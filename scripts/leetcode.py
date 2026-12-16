"""Build lib/leetcode-data.json from data/leetcode/*.txt.

File format (one problem per line):

    # lesson-slug                 start a lesson's list (a lesson in content/patterns)
    ## Sub-topic                  label for the problems that follow (optional)
    704 | Binary Search | E | note
    253 | Meeting Rooms II | M* | heap of end times       (* = LeetCode Premium)
    50  | Pow(x, n) | M | fast power | powx-n             (5th field: slug override)

The same problem may appear in several lessons; every mention must agree on its
title and difficulty, which catches typos in problem numbers. Run:

    python scripts/leetcode.py
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data", "leetcode")
OUT = os.path.join(ROOT, "lib", "leetcode-data.json")
LESSONS_DIR = os.path.join(ROOT, "content", "patterns")
DIFF = {"E": "easy", "M": "medium", "H": "hard"}


def slugify(title):
    s = title.lower().replace("`", "")
    s = re.sub(r"[^a-z0-9\s-]", "", s)
    s = re.sub(r"[\s-]+", "-", s).strip("-")
    return s


def lesson_title(slug):
    path = os.path.join(LESSONS_DIR, slug + ".mdx")
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as f:
        for line in f:
            if line.startswith("title:"):
                return line[6:].strip().strip('"')
    return slug


def main():
    catalog, lessons, errors = {}, {}, []
    order = []
    for path in sorted(glob.glob(os.path.join(DATA, "*.txt"))):
        lesson, group = None, ""
        for n, raw in enumerate(open(path, encoding="utf-8"), 1):
            line = raw.strip()
            where = f"{os.path.basename(path)}:{n}"
            if not line or line.startswith("//"):
                continue
            if line.startswith("## "):
                group = line[3:].strip()
                continue
            if line.startswith("# "):
                lesson = line[2:].strip()
                group = ""
                if lesson in lessons:
                    errors.append(f"{where}: lesson {lesson} listed twice")
                lessons[lesson] = []
                order.append(lesson)
                if lesson_title(lesson) is None:
                    errors.append(f"{where}: no lesson content/patterns/{lesson}.mdx")
                continue
            parts = [p.strip() for p in line.split("|")]
            if len(parts) < 3 or not parts[0].isdigit():
                errors.append(f"{where}: cannot parse: {line}")
                continue
            pid, title, d = int(parts[0]), parts[1], parts[2]
            note = parts[3] if len(parts) > 3 else ""
            slug = parts[4] if len(parts) > 4 and parts[4] else slugify(title)
            paid = d.endswith("*")
            d = d.rstrip("*")
            if d not in DIFF:
                errors.append(f"{where}: bad difficulty {d!r}")
                continue
            entry = {"title": title, "difficulty": DIFF[d], "paid": paid, "slug": slug}
            prev = catalog.get(pid)
            if prev:
                for k in ("title", "difficulty", "paid", "slug"):
                    if prev[k] != entry[k]:
                        errors.append(f"{where}: #{pid} {k} {entry[k]!r} disagrees with earlier {prev[k]!r}")
            else:
                catalog[pid] = entry
            if lesson is None:
                errors.append(f"{where}: problem before any # lesson")
                continue
            if any(p[0] == pid for p in lessons[lesson]):
                errors.append(f"{where}: #{pid} twice in {lesson}")
                continue
            lessons[lesson].append([pid, group, note])

    # titles must be unique too (two numbers with one title = a wrong number)
    seen = {}
    for pid, e in catalog.items():
        key = e["title"].lower()
        if key in seen and seen[key] != pid:
            errors.append(f"title {e['title']!r} used for #{seen[key]} and #{pid}")
        seen[key] = pid

    if errors:
        print("\n".join(errors))
        print(f"\n{len(errors)} error(s); nothing written")
        sys.exit(1)

    out = {
        "catalog": {str(k): catalog[k] for k in sorted(catalog)},
        "lessons": {s: {"title": lesson_title(s), "problems": lessons[s]} for s in order},
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    per = {k: 0 for k in DIFF.values()}
    for e in catalog.values():
        per[e["difficulty"]] += 1
    mentions = sum(len(v) for v in lessons.values())
    print(f"{len(catalog)} problems ({per['easy']} easy, {per['medium']} medium, {per['hard']} hard), "
          f"{mentions} mentions across {len(lessons)} lessons -> {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
