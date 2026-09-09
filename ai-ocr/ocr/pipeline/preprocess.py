import cv2


def preprocess_image(image):

    if image is None:
        raise ValueError("Invalid image received")

    # Convert to grayscale
    gray = cv2.cvtColor(
        image,
        cv2.COLOR_BGR2GRAY
    )

    # Remove small noise
    denoised = cv2.medianBlur(
        gray,
        3
    )

    # Improve text/background separation
    thresholded = cv2.threshold(
        denoised,
        0,
        255,
        cv2.THRESH_BINARY + cv2.THRESH_OTSU
    )[1]

    return thresholded