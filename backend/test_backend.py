import requests
from PIL import Image
import io
import time
import sys

BASE_URL = "http://127.0.0.1:8000"

def create_dummy_image():
    img = Image.new('RGB', (100, 100), color = 'red')
    buf = io.BytesIO()
    img.save(buf, format='PNG')
    buf.seek(0)
    return buf

def test_flow():
    print("Waiting for server...")
    for _ in range(10):
        try:
            requests.get(BASE_URL)
            break
        except requests.ConnectionError:
            time.sleep(1)
            print(".", end="", flush=True)
    else:
        print("\nServer failed to start.")
        sys.exit(1)
    
    print("\nServer is up. Testing Encode...")
    
    # Test Encode
    img_buf = create_dummy_image()
    files = {'image': ('test.png', img_buf, 'image/png')}
    data = {'text': 'SecretMessage123'}
    
    response = requests.post(f"{BASE_URL}/api/encode", files=files, data=data)
    
    if response.status_code != 200:
        print(f"Encode failed: {response.text}")
        sys.exit(1)
        
    encoded_img_content = response.content
    print(f"Encode success. Received {len(encoded_img_content)} bytes.")
    
    # Test Decode
    print("Testing Decode...")
    files_decode = {'image': ('encoded.png', io.BytesIO(encoded_img_content), 'image/png')}
    
    response_decode = requests.post(f"{BASE_URL}/api/decode", files=files_decode)
    
    if response_decode.status_code != 200:
        print(f"Decode failed: {response_decode.text}")
        sys.exit(1)
        
    result = response_decode.json()
    print(f"Decode result: {result}")
    
    if result.get("text") == "SecretMessage123":
        print("SUCCESS: Message matches!")
    else:
        print("FAILURE: Message mismatch.")
        sys.exit(1)

if __name__ == "__main__":
    test_flow()
