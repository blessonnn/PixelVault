from lsb import LSBSteganography
from PIL import Image
import numpy as np
import io

def test_lsb():
    print("Testing LSB locally...")
    lsb = LSBSteganography()
    
    # Create dummy image
    img = Image.new('RGB', (100, 100), color = 'red')
    
    # Save to bytes just like upload would
    buf = io.BytesIO()
    img.save(buf, format='PNG')
    buf.seek(0)
    
    msg = "Hello World"
    print(f"Encoding '{msg}'...")
    
    try:
        # Encode
        encoded_img = lsb.encode(buf, msg)
        print("Encode successful.")
        
        # Save encoded to bytes
        enc_buf = io.BytesIO()
        encoded_img.save(enc_buf, format='PNG')
        enc_buf.seek(0)
        
        # Decode
        print("Decoding...")
        decoded = lsb.decode(enc_buf)
        print(f"Decoded: '{decoded}'")
        
        if decoded == msg:
            print("SUCCESS")
        else:
            print("FAILURE: Mismatch")
            
    except Exception as e:
        print(f"ERROR: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_lsb()
