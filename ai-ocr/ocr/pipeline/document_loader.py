import os
import cv2
import numpy as np
import fitz


def load_pages(file_path):

    extension = os.path.splitext(file_path)[1].lower()

    # Image document
    if extension in {".jpg", ".jpeg", ".png"}:

        image = cv2.imread(file_path)

        if image is None:
            raise ValueError("Image could not be read")

        return [image]

    # PDF document
    if extension == ".pdf":

        pages = []

        with fitz.open(file_path) as pdf:

            for page in pdf:

                pix = page.get_pixmap(
                    matrix=fitz.Matrix(2, 2),
                    alpha=False
                )

                image = np.frombuffer(
                    pix.samples,
                    dtype=np.uint8
                )

                image = image.reshape(
                    pix.height,
                    pix.width,
                    pix.n
                )

                if pix.n == 4:

                    image = cv2.cvtColor(
                        image,
                        cv2.COLOR_RGBA2BGR
                    )

                else:

                    image = cv2.cvtColor(
                        image,
                        cv2.COLOR_RGB2BGR
                    )

                pages.append(image)

        return pages

    raise ValueError("Unsupported document format")