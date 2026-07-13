import urllib.request
import os

def download_video():
    # Direct CDN URL to Mixkit's high-definition tropical beach resort video loop
    url = "https://assets.mixkit.co/videos/preview/mixkit-resort-swimming-pool-and-beach-palm-trees-43285-large.mp4"
    target_path = "public/assets/hero.mp4"
    os.makedirs(os.path.dirname(target_path), exist_ok=True)
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
    
    print(f"Downloading stock video from: {url}")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            if response.status == 200:
                with open(target_path, 'wb') as out_file:
                    out_file.write(response.read())
                print(f"Successfully downloaded high-definition resort video to {target_path} (Size: {os.path.getsize(target_path)} bytes)")
                return True
    except Exception as e:
        print(f"Failed to download. Error: {e}")
    return False

if __name__ == "__main__":
    download_video()
