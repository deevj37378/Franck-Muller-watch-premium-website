import imageio
import numpy as np
import os
from PIL import Image

def make_video():
    public_dir = r"c:\Users\Admin\Desktop\Frank Muller Watch website\public"
    video_path = os.path.join(public_dir, "hero-video.mp4")
    
    img_path = r"c:\Users\Admin\Desktop\Frank Muller Watch website\public\assets\photo\q1.png"
    img = Image.open(img_path).convert("RGB")
    
    # Write H.264 MP4 to ensure cross-browser compatibility
    writer = imageio.get_writer(video_path, fps=15, format='FFMPEG', codec='libx264')
    frame = np.array(img)
    for _ in range(15):
        writer.append_data(frame)
    writer.close()
    print("Video created natively with H.264 codec.")

if __name__ == "__main__":
    make_video()
