"""Build lib/leetcode-data.json from data/leetcode/*.txt.

File format (one problem per line):

    # lesson-slug                 start a lesson's list (a lesson in content/patterns)
    ## Sub-topic                  label for the problems that follow (optional)
    @ lesson-key                  include every problem of another lesson's list
    @ lesson-key :: Sub-topic     include one sub-topic of it (=> New label to relabel)
    704 | Binary Search | E | note
    253 | Meeting Rooms II | M* | heap of end times       (* = LeetCode Premium)
    50  | Pow(x, n) | M | fast power | powx-n             (5th field: slug override)

Files in data/leetcode/<track>/ belong to content/<track>; their lessons are keyed
"<track>/<slug>" (e.g. "dsa/arrays"). Top-level files are the patterns track and
keep plain slugs. Includes copy problems in order and skip ones already listed.

The same problem may appear in several lessons; every mention must agree on its
title and difficulty, which catches typos in problem numbers. Run:

    python scripts/leetcode.py
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data", "leetcode")
OUT = os.path.join(ROOT, "lib", "leetcode-data.json")
DIFF = {"E": "easy", "M": "medium", "H": "hard"}


def slugify(title):
    s = title.lower().replace("`", "")
    s = re.sub(r"[^a-z0-9\s-]", "", s)
    s = re.sub(r"[\s-]+", "-", s).strip("-")
    return s


def split_key(key):
    return key.split("/", 1) if "/" in key else ("patterns", key)


def lesson_title(key):
    track, slug = split_key(key)
    path = os.path.join(ROOT, "content", track, slug + ".mdx")
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as f:
        for line in f:
            if line.startswith("title:"):
                return line[6:].strip().strip('"')
    return slug


def main():
    catalog, lessons, errors = {}, {}, []
    order, includes = [], {}
    files = sorted(glob.glob(os.path.join(DATA, "*.txt"))) + sorted(glob.glob(os.path.join(DATA, "*", "*.txt")))
    for path in files:
        sub = os.path.basename(os.path.dirname(path))
        prefix = "" if os.path.normpath(os.path.dirname(path)) == os.path.normpath(DATA) else sub + "/"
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
                lesson = prefix + line[2:].strip()
                group = ""
                if lesson in lessons:
                    errors.append(f"{where}: lesson {lesson} listed twice")
                lessons[lesson] = []
                order.append(lesson)
                if lesson_title(lesson) is None:
                    errors.append(f"{where}: no lesson content/{'/'.join(split_key(lesson))}.mdx")
                continue
            if line.startswith("@ "):
                spec, _, relabel = line[2:].partition("=>")
                src, _, only = spec.partition("::")
                if lesson is None:
                    errors.append(f"{where}: include before any # lesson")
                    continue
                lessons[lesson].append(("@", src.strip(), only.strip(), relabel.strip(), where))
                includes.setdefault(lesson, True)
                continue
            parts = [p.strip() for p in line.split("|")]
            if len(parts) > 5:
                errors.append(f"{where}: too many '|' fields (a note may not contain '|'): {line}")
                continue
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

    # resolve includes (recursively), keeping order and skipping repeats
    done = {}

    def resolve(key, stack=()):
        if key in done:
            return done[key]
        if key in stack:
            errors.append(f"include cycle: {' -> '.join(stack + (key,))}")
            return []
        out, ids = [], set()
        for item in lessons.get(key, []):
            if item[0] == "@":
                _, src, only, relabel, where = item
                if src not in lessons:
                    errors.append(f"{where}: no lesson list {src!r} to include")
                    continue
                got = resolve(src, stack + (key,))
                if only:
                    got = [p for p in got if p[1] == only]
                    if not got:
                        errors.append(f"{where}: {src} has no sub-topic {only!r}")
                for pid, g, note in got:
                    if pid not in ids:
                        ids.add(pid)
                        out.append([pid, relabel or g, note])
            elif item[0] not in ids:
                ids.add(item[0])
                out.append(item)
        done[key] = out
        return out

    for key in order:
        resolve(key)
    lessons = done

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
        "lessons": {s: {"title": lesson_title(s), "track": split_key(s)[0], "problems": lessons[s]} for s in order},
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    per = {k: 0 for k in DIFF.values()}
    for e in catalog.values():
        per[e["difficulty"]] += 1
    mentions = sum(len(v) for v in lessons.values())
    for track in sorted({split_key(k)[0] for k in order}):
        keys = [k for k in order if split_key(k)[0] == track]
        ids = {p[0] for k in keys for p in lessons[k]}
        print(f"  {track}: {len(keys)} lessons, {len(ids)} distinct problems, {sum(len(lessons[k]) for k in keys)} mentions")
    print(f"{len(catalog)} problems ({per['easy']} easy, {per['medium']} medium, {per['hard']} hard), "
          f"{mentions} mentions across {len(lessons)} lessons -> {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
