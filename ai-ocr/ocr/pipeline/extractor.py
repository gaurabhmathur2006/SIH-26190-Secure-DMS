import pytesseract


def extract_text(processed_image):

    config = r"--oem 3 --psm 6"

    text = pytesseract.image_to_string(
        processed_image,
        config=config
    )

    return text.strip()