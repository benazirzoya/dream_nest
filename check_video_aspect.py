import cv2

def check_video_info(filename):
    print(f"Checking video: {filename}")
    cap = cv2.VideoCapture(filename)
    if not cap.isOpened():
        print("Error: Could not open video file.")
        return
        
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    fps = cap.get(cv2.CAP_PROP_FPS)
    frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duration = frame_count / fps if fps > 0 else 0
    
    print(f"  Resolution: {width} x {height} (Aspect Ratio: {width/height:.2f})")
    print(f"  FPS: {fps:.2f}")
    print(f"  Total Frames: {frame_count}")
    print(f"  Duration: {duration:.2f} seconds")
    cap.release()

if __name__ == "__main__":
    check_video_info("reference.mp4")
    print("-" * 40)
    check_video_info("Screen Recording 2026-07-03 235528.mp4")
