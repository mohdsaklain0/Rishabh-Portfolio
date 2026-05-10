import os
import json

# Adjust paths because this script is inside 'scripts/' folder
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORK_THUMBS = os.path.join(BASE_DIR, 'work-thumbs')
GUIDELINES_DIR = os.path.join(BASE_DIR, 'Work', 'Work-Over-Brand-Guidlines')
DATA_OUT = os.path.join(BASE_DIR, 'data', 'data.js')

ig_links = [
    "https://www.instagram.com/p/DXPFlL9E-OZ/",
    "https://www.instagram.com/p/DX_2OE4zWIS/",
    "https://www.instagram.com/p/DLoz7Qnvwmn/",
    "https://www.instagram.com/p/DLuakQpPrEi/",
    "https://www.instagram.com/p/DLzMAIXz356/",
    "https://www.instagram.com/p/DL2XpZQvzme/",
    "https://www.instagram.com/p/DL7OwAzzY00/",
    "https://www.instagram.com/p/DMcuzIxTPk8/",
    "https://www.instagram.com/p/DVbLVYwj7Hd/",
    "https://www.instagram.com/p/DSILvFdj2ht/",
    "https://www.instagram.com/p/DSrWnScj8PZ/"
]

data = {
    'videos': [],
    'statics': [],
    'guidelines': []
}

# Example brand names for placeholders
brands = ["Colorbar", "Lakme", "Firebolt", "Hindware", "Kiehl's", "Indigo", "McCain", "Lectrix", "Jovees", "Real Juice", "Tarc"]

for i, link in enumerate(ig_links):
    data['videos'].append({
        'url': link,
        'brand': brands[i % len(brands)],
        'subtitle': 'Campaign Name / Description'
    })

if os.path.exists(WORK_THUMBS):
    for brand in sorted(os.listdir(WORK_THUMBS)):
        brand_path = os.path.join(WORK_THUMBS, brand)
        if os.path.isdir(brand_path) and not brand.startswith('.'):
            for f in os.listdir(brand_path):
                if f.lower().endswith('.jpg') or f.lower().endswith('.png'):
                    # Save relative path for html
                    rel_path = f"work-thumbs/{brand}/{f}".replace('\\', '/')
                    data['statics'].append({
                        'brand': brand,
                        'file': rel_path
                    })

if os.path.exists(GUIDELINES_DIR):
    for f in os.listdir(GUIDELINES_DIR):
        if f.lower().endswith('.pdf'):
            rel_path = f"Work/Work-Over-Brand-Guidlines/{f}".replace('\\', '/')
            data['guidelines'].append({
                'name': f,
                'file': rel_path
            })

os.makedirs(os.path.dirname(DATA_OUT), exist_ok=True)
with open(DATA_OUT, 'w', encoding='utf-8') as f:
    f.write(f"const portfolioData = {json.dumps(data, indent=2)};")

print(f"Generated {DATA_OUT}")
