"""
Generate optimized web thumbnails for all brand work images.
Creates a 'work-thumbs' folder with resized images (max 800px wide, JPEG quality 82).
"""
import os
from PIL import Image

WORK_DIR = r"C:\Users\moham\Downloads\Rishabh-Agarwal-Portfolio\work"
THUMB_DIR = r"C:\Users\moham\Downloads\Rishabh-Agarwal-Portfolio\work-thumbs"
MAX_WIDTH = 800
JPEG_QUALITY = 82
SUPPORTED = {'.jpg', '.jpeg', '.png'}

os.makedirs(THUMB_DIR, exist_ok=True)

brand_data = {}

def process_folder(folder_path, brand_name, prefix=""):
    items = []
    for f in sorted(os.listdir(folder_path)):
        full = os.path.join(folder_path, f)
        ext = os.path.splitext(f)[1].lower()
        if os.path.isdir(full) and not f.startswith('.'):
            items.extend(process_folder(full, brand_name, prefix=f + "_"))
        elif ext in SUPPORTED:
            try:
                img = Image.open(full)
                w, h = img.size
                if w > MAX_WIDTH:
                    ratio = MAX_WIDTH / w
                    new_h = int(h * ratio)
                    img = img.resize((MAX_WIDTH, new_h), Image.LANCZOS)
                brand_dir = os.path.join(THUMB_DIR, brand_name)
                os.makedirs(brand_dir, exist_ok=True)
                safe_name = (prefix + f).replace(' ', '_').replace('(', '').replace(')', '')
                if not safe_name.lower().endswith('.jpg'):
                    safe_name = os.path.splitext(safe_name)[0] + '.jpg'
                out_path = os.path.join(brand_dir, safe_name)
                if img.mode in ('RGBA', 'P'):
                    img = img.convert('RGB')
                img.save(out_path, 'JPEG', quality=JPEG_QUALITY)
                items.append({
                    'file': safe_name,
                    'w': img.size[0],
                    'h': img.size[1],
                    'aspect': round(img.size[0] / img.size[1], 2)
                })
                print(f"  OK {brand_name}/{safe_name} ({img.size[0]}x{img.size[1]})")
            except Exception as e:
                print(f"  FAIL {f}: {e}")
        elif ext == '.mp4':
            items.append({
                'file': f,
                'type': 'video',
                'original_path': os.path.relpath(full, r"C:\Users\moham\Downloads\Rishabh-Agarwal-Portfolio").replace('\\', '/')
            })
            print(f"  VIDEO {brand_name}/{f} (video)")
    return items

for brand in sorted(os.listdir(WORK_DIR)):
    brand_path = os.path.join(WORK_DIR, brand)
    if os.path.isdir(brand_path) and not brand.startswith('.'):
        print(f"\n[BRAND] {brand}")
        items = process_folder(brand_path, brand)
        brand_data[brand] = items
        print(f"   -> {len(items)} assets")

print("\n\n=== BRAND SUMMARY ===")
for brand, items in brand_data.items():
    imgs = [i for i in items if 'type' not in i]
    vids = [i for i in items if i.get('type') == 'video']
    print(f"{brand}: {len(imgs)} images, {len(vids)} videos")
print(f"\nTotal: {sum(len(v) for v in brand_data.values())} assets across {len(brand_data)} brands")
