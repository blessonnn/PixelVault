from PIL import Image
import numpy as np

class LSBSteganography:
    def __init__(self):
        self.delimiter = b"#####EOF#####"

    def encode(self, image_file, secret_text):
        """
        Embeds secret text into the image using LSB.
        Returns the processed image.
        """
        # Open image and convert to RGB
        img = Image.open(image_file).convert('RGB')
        width, height = img.size
        pixels = np.array(img)

        # Convert text to binary
        data = secret_text.encode('utf-8') + self.delimiter
        binary_data = ''.join([format(byte, '08b') for byte in data])
        data_len = len(binary_data)
        
        if data_len > width * height * 3:
            raise ValueError("Text is too long to hide in this image.")

        # Flatten pixel array to simplify iteration
        flat_pixels = pixels.reshape(-1)

        # Modify LSBs
        for i in range(data_len):
            pixel_val = flat_pixels[i]
            bit = int(binary_data[i])
            
            # Clear LSB and set new bit
            flat_pixels[i] = (pixel_val & 254) | bit

        # Reshape back to image dimensions
        encoded_pixels = flat_pixels.reshape((height, width, 3))
        encoded_img = Image.fromarray(encoded_pixels.astype('uint8'), 'RGB')
        
        return encoded_img

    def decode(self, image_file):
        """
        Extracts secret text from the image using LSB.
        """
        img = Image.open(image_file).convert('RGB')
        pixels = np.array(img)
        flat_pixels = pixels.reshape(-1)

        # Extract LSBs
        binary_data = ""
        # We process in chunks to avoid massive strings if possible, 
        # but for simplicity we'll just iterate looking for delimiter
        
        # Optimization: Just extract enough to potentially find delimiter
        # But for full message we need to go until we find it.
        
        # New approach: Extract all LSBs? No, too slow for big images.
        # Extract bit by bit and check for delimiter?
        
        extracted_bytes = bytearray()
        current_byte_bits = []
        
        for val in flat_pixels:
            current_byte_bits.append(val & 1)
            
            if len(current_byte_bits) == 8:
                byte_val = 0
                for bit in current_byte_bits:
                    byte_val = (byte_val << 1) | bit
                
                extracted_bytes.append(byte_val)
                current_byte_bits = []
                
                # Check for delimiter at the end
                if extracted_bytes.endswith(self.delimiter):
                    return extracted_bytes[:-len(self.delimiter)].decode('utf-8', errors='ignore')

        # If we went through whole image and didn't find delimiter:
        return ""
