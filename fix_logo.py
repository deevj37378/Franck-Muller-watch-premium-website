from PIL import Image, ImageDraw, ImageFont
import os

public_dir = r"c:\Users\Admin\Desktop\Frank Muller Watch website\public"
photo_dir = os.path.join(public_dir, "assets", "photo")

# Create a clear, high-res text logo for "FRANCK MULLER"
logo = Image.new("RGBA", (1400, 200), (0, 0, 0, 0))
d = ImageDraw.Draw(logo)

# We use the default font but scale it heavily, or just draw basic lines.
# Actually, since we might not have good fonts, let's just use PIL's default 
# and resize it upscale! (No, default font is terrible).
# Let's try to load a windows font: Times New Roman or Arial.
try:
    font = ImageFont.truetype("times.ttf", 100)
    font_small = ImageFont.truetype("times.ttf", 40)
except IOError:
    # fallback to default
    font = ImageFont.load_default()
    font_small = font

# Draw Franck Muller
w = d.textlength("FRANCK MULLER", font=font) if hasattr(d, 'textlength') else 1000
d.text(((1400 - w) / 2, 20), "FRANCK MULLER", fill=(255, 255, 255, 255), font=font)

# Draw GENEVE
w2 = d.textlength("GENEVE", font=font_small) if hasattr(d, 'textlength') else 400
d.text(((1400 - w2) / 2, 130), "GENEVE", fill=(255, 255, 255, 200), font=font_small)

# Trim transparent edges (roughly)
bbox = logo.getbbox()
if bbox:
    logo = logo.crop(bbox)

logo.save(os.path.join(photo_dir, "logo.webp"))
print("High-res logo created.")
