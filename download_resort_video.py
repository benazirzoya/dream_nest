import urllib.request
import os

def download_video():
    # Direct CDN URLs to Pexels high-definition (1080p, 16:9 horizontal) luxury beach resort video loops
    urls = [
        "https://images.pexels.com/video-files/3125396/3125396-hd_1920_1080_25fps.mp4", # Breathtaking overwater villa and pool
        "https://images.pexels.com/video-files/853846/853846-hd_1920_1080_25fps.mp4",   # Drone over tropical island beach resort
        "https://images.pexels.com/video-files/1893490/1893490-hd_1920_1080_24fps.mp4",  # Palms waving over crystal clear sea
        "https://images.pexels.com/video-files/2040188/2040188-hd_1920_1080_24fps.mp4"   # Luxury Maldives resort overwater bungalows
    ]
    
    target_path = "public/assets/hero.mp4"
    os.makedirs(os.path.dirname(target_path), exist_ok=True)
    
    # Standard desktop browser user-agent to bypass CDN blocks
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
    
    for url in urls:
        print(f"Trying to download: {url}")
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as response:
                if response.status == 200:
                    with open(target_path, 'wb') as out_file:
                        out_file.write(response.read())
                    print(f"Successfully downloaded high-definition resort video to {target_path} (Size: {os.path.getsize(target_path)} bytes)")
                    return True
        except Exception as e:
            print(f"Failed to download from {url}. Error: {e}")
            
    print("Error: All download attempts failed.")
    return False

if __name__ == "__main__":
    download_video()
