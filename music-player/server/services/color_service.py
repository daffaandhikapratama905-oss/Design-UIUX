from PIL import Image
import io

def rgb_to_hex(rgb: tuple) -> str:
    return "#{:02x}{:02x}{:02x}".format(rgb[0], rgb[1], rgb[2])

def extract_colors(image_bytes: bytes) -> dict:
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((50, 50))
    paletted = img.quantize(colors=4)
    palette = paletted.getpalette()

    primary_rgb = tuple(palette[0:3])
    accent_rgb = tuple(palette[3:6]) if len(palette) >= 6 else primary_rgb

    return {
        "primary_color": rgb_to_hex(primary_rgb),
        "accent_color": rgb_to_hex(accent_rgb),
    }
