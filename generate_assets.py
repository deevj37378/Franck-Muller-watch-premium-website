import os
import shutil
from PIL import Image, ImageEnhance, ImageFilter, ImageOps
import sys

def create_assets():
    base_img_path = r"C:\Users\Admin\.gemini\antigravity\brain\bdb9eddf-4da8-439b-8e7e-b5673ecc1e52\luxury_watch_1775685802536.png"
    public_dir = r"c:\Users\Admin\Desktop\Frank Muller Watch website\public"
    photo_dir = os.path.join(public_dir, "assets", "photo")
    v3_dir = os.path.join(photo_dir, "v3")

    os.makedirs(v3_dir, exist_ok=True)

    img = Image.open(base_img_path).convert("RGBA")

    # Resize base image to fit standard sizes
    hero = img.resize((1920, 1080), Image.Resampling.LANCZOS)
    
    # logo.webp (tiny circle or scaled text... let's just make a white logo text)
    from PIL import ImageDraw, ImageFont
    logo = Image.new("RGBA", (300, 100), (0, 0, 0, 0))
    d = ImageDraw.Draw(logo)
    d.text((10, 10), "FRANCK MULLER", fill=(255, 255, 255, 255))
    logo.save(os.path.join(photo_dir, "logo.webp"))

    # bg1.png - dark macro background
    bg1 = ImageEnhance.Brightness(img).enhance(0.5)
    bg1 = bg1.filter(ImageFilter.GaussianBlur(5))
    bg1.save(os.path.join(photo_dir, "bg1.png"))

    # watch.png - transparent watch
    # For a placeholder, just use the generated image, maybe crop circle
    img.save(os.path.join(photo_dir, "watch.png"))
    img.save(os.path.join(photo_dir, "ethos-watch.png"))
    
    # RS variants
    rs_img = ImageOps.colorize(img.convert("L"), black="black", white="#f7a1c6").convert("RGBA")
    rs_img.save(os.path.join(photo_dir, "ethos-watch-rs.png"))
    
    bg1.save(os.path.join(photo_dir, "ethos-bg.png"))
    rs_bg = ImageOps.colorize(bg1.convert("L"), black="black", white="#f7a1c6").convert("RGBA")
    rs_bg.save(os.path.join(photo_dir, "ethos-bg-rs.png"))

    # q1.png, z1.png
    bg1.save(os.path.join(photo_dir, "q1.png"))
    img.save(os.path.join(photo_dir, "z1.png"))

    # Generate 152 frames
    print("Generating 152 frames...")
    base_frame = hero.copy()
    for i in range(152):
        frame = base_frame.copy()
        
        # Simple animation: rotate and zoom slowly
        scale = 1.0 + (i / 152.0) * 0.5
        angle = (i / 152.0) * 90
        
        # apply transformation
        frame = frame.rotate(angle, resample=Image.Resampling.BICUBIC)
        
        new_w = int(1920 / scale)
        new_h = int(1080 / scale)
        
        left = (1920 - new_w) / 2
        top = (1080 - new_h) / 2
        right = (1920 + new_w) / 2
        bottom = (1080 + new_h) / 2
        
        frame = frame.crop((left, top, right, bottom))
        frame = frame.resize((1920, 1080), Image.Resampling.LANCZOS)
        
        frame.convert("RGB").save(os.path.join(v3_dir, f"ezgif-frame-{str(i+1).zfill(3)}.jpg"), quality=85)

    print("Frames generated.")

if __name__ == "__main__":
    create_assets()
