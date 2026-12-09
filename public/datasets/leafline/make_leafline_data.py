"""Generate the Leafline sample datasets used in the CSverse Python track.

Pure standard library: no installs needed, and the same seed gives the same
data on every Python version.   Run:  python make_leafline_data.py
Writes products.csv, customers.csv, orders.csv and tickets.csv into ./data
"""
import csv
import random
from datetime import date, datetime, timedelta
from pathlib import Path

rng = random.Random(42)
OUT = Path("data")
OUT.mkdir(exist_ok=True)
START, END = date(2023, 1, 1), date(2025, 12, 31)

# ------------------------------------------------------------------ products
CATALOGUE = [  # name, category, price, cost
    ("Monstera Deliciosa", "Indoor", 34, 14), ("Snake Plant", "Indoor", 22, 8),
    ("Fiddle Leaf Fig", "Indoor", 45, 19), ("Pothos Golden", "Indoor", 15, 5),
    ("Peace Lily", "Indoor", 19, 7), ("ZZ Plant", "Indoor", 26, 10),
    ("Calathea Orbifolia", "Indoor", 29, 12), ("Rubber Plant", "Indoor", 27, 11),
    ("Echeveria Trio", "Succulents", 16, 5), ("Aloe Vera", "Succulents", 12, 4),
    ("Jade Plant", "Succulents", 14, 5), ("Cactus Collection", "Succulents", 24, 9),
    ("Olive Tree", "Outdoor", 69, 31), ("Lavender Pack", "Outdoor", 18, 6),
    ("Japanese Maple", "Outdoor", 79, 36), ("Herb Garden Kit", "Outdoor", 21, 8),
    ("Terracotta Pot S", "Pots", 8, 2.5), ("Terracotta Pot L", "Pots", 18, 6),
    ("Ceramic Pot White", "Pots", 24, 8), ("Self-Watering Pot", "Pots", 29, 11),
    ("Plant Food 500ml", "Care", 9, 2.5), ("Repotting Soil 10L", "Care", 11, 3.5),
    ("Mister Bottle", "Care", 7, 2), ("Grow Light", "Care", 39, 17),
]
products = [{"product_id": f"P{i:03d}", "name": n, "category": c, "price": float(p), "cost": float(k)}
            for i, (n, c, p, k) in enumerate(CATALOGUE, start=1)]
popularity = [rng.gammavariate(2, 1) for _ in products]

def pick_products(k):
    """k distinct products, more popular ones more likely."""
    chosen, pool, weights = [], list(range(len(products))), popularity[:]
    for _ in range(k):
        i = rng.choices(range(len(pool)), weights)[0]
        chosen.append(pool.pop(i)); weights.pop(i)
    return chosen

# ------------------------------------------------------------------ customers
COUNTRIES, COUNTRY_W = ["GB", "DE", "FR", "NL", "IE"], [40, 22, 18, 12, 8]
CHANNELS, CHANNEL_W = ["organic", "paid_search", "social", "referral", "email"], [30, 25, 20, 15, 10]
LOYALTY = {"organic": 1.0, "paid_search": 0.7, "social": 0.6, "referral": 1.5, "email": 1.3}
span = (END - START).days - 30
signups = sorted(rng.randrange(span) for _ in range(5000))
customers = []
for i, day in enumerate(signups, start=1):
    channel = rng.choices(CHANNELS, CHANNEL_W)[0]
    newsletter = rng.random() < 0.45
    customers.append({
        "customer_id": f"C{i:05d}", "signup_date": START + timedelta(days=day),
        "country": rng.choices(COUNTRIES, COUNTRY_W)[0], "acquisition_channel": channel,
        "newsletter": newsletter,
        # hidden: how engaged this customer is (referral, email and newsletter help)
        "_engagement": LOYALTY[channel] * (1.3 if newsletter else 1.0) * rng.lognormvariate(0, 0.4),
    })

# ------------------------------------------------------------------ orders (one row per line)
MONTH_W = [0.7, 0.8, 1.2, 1.5, 1.5, 1.2, 1.0, 0.9, 1.0, 1.0, 1.1, 1.4]  # spring and December peaks
orders, n = [], 0
for c in customers:
    eng = c["_engagement"]
    churn_p = min(max(0.28 / eng, 0.05), 0.6)
    t = c["signup_date"] + timedelta(days=rng.randrange(10))
    while t <= END:
        if rng.random() < MONTH_W[t.month - 1] / 1.5:
            n += 1
            when = datetime(t.year, t.month, t.day) + timedelta(minutes=rng.randrange(7 * 60, 23 * 60))
            device = "web" if rng.random() < 0.62 else "app"
            discount = rng.choice([0, 0, 0, 10, 15, 20])
            for p in pick_products(rng.randint(1, 3)):
                orders.append({"order_id": f"O{n:06d}", "order_date": when, "customer_id": c["customer_id"],
                               "product_id": products[p]["product_id"], "quantity": rng.choice([1, 1, 1, 2, 2, 3]),
                               "unit_price": products[p]["price"], "discount_pct": discount, "device": device})
            if rng.random() < churn_p:
                break
        t += timedelta(days=rng.expovariate(eng / 55) + 3)

# ------------------------------------------------------------------ real-world mess
for row in rng.sample(orders, int(len(orders) * 0.015)):
    row["quantity"] = -row["quantity"]                      # refunds recorded as negative lines
for row in rng.sample(orders, 6):
    row["unit_price"] = 999.0                               # typos in the price field
for row in rng.sample(orders, int(len(orders) * 0.01)):
    row["discount_pct"] = ""                                # missing values
orders += [dict(r) for r in rng.sample(orders, 40)]         # duplicated rows from a re-run export
orders.sort(key=lambda r: (r["order_date"], r["order_id"], r["product_id"]))

VARIANTS = {"GB": ["gb", "UK", "GB "], "DE": ["de", "Germany"], "FR": ["fr", "France "],
            "NL": ["nl", "Netherlands"], "IE": ["ie", "Ireland"]}
for c in rng.sample(customers, 120):
    c["country"] = rng.choice(VARIANTS[c["country"]])       # inconsistent country codes

# ------------------------------------------------------------------ support tickets
TOPICS = {
    "delivery": ["Where is my order {o}?", "My parcel has not arrived yet, it has been {d} days.",
                 "Tracking for {o} has not updated since Monday."],
    "damaged": ["My {p} arrived with broken leaves and a cracked pot.",
                "The box was crushed and the {p} is snapped in half.", "Soil everywhere, {p} damaged in transit."],
    "plant_care": ["The leaves on my {p} are turning yellow, what am I doing wrong?",
                   "How often should I water the {p}?", "My {p} has brown tips, is it too much sun?"],
    "billing": ["I was charged twice for order {o}.", "The discount code did not apply to {o}.",
                "Can I get a VAT invoice for {o}?"],
    "returns": ["I would like to return the {p}, it is too big for my flat.",
                "How do I send back order {o}?", "Can I swap the {p} for a different size?"],
}
names = {p["product_id"]: p["name"] for p in products}
first_lines = {}
for r in orders:
    first_lines.setdefault(r["order_id"], r)
tickets = []
for r in rng.sample(list(first_lines.values()), 1500):
    kind = rng.choices(list(TOPICS), [30, 15, 25, 15, 15])[0]
    text = rng.choice(TOPICS[kind]).format(o=r["order_id"], p=names[r["product_id"]], d=rng.randint(5, 14))
    tickets.append({"ticket_id": "", "created_at": r["order_date"] + timedelta(days=rng.randint(1, 14)),
                    "customer_id": r["customer_id"], "category": kind, "message": text})
tickets.sort(key=lambda t: t["created_at"])
for i, t in enumerate(tickets, start=1):
    t["ticket_id"] = f"T{i:05d}"

# ------------------------------------------------------------------ write
def write(name, rows):
    rows = [{k: v for k, v in r.items() if not k.startswith("_")} for r in rows]
    with open(OUT / f"{name}.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0]))
        w.writeheader()
        w.writerows(rows)
    print(f"{name:<10}{len(rows):>8,} rows")

write("products", products)
write("customers", customers)
write("orders", orders)
write("tickets", tickets)
