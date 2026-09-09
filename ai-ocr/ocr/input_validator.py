import os

SUPPORTED_EXTENSIONS = {
    ".pdf",
    ".jpg",
    ".jpeg",
    ".png"
}


def validate_file(file_path):

    if not os.path.exists(file_path):
        return {
            "valid": False,
            "status": "FILE_NOT_FOUND"
        }

    if not os.path.isfile(file_path):
        return {
            "valid": False,
            "status": "INVALID_FILE"
        }

    extension = os.path.splitext(file_path)[1].lower()

    if extension not in SUPPORTED_EXTENSIONS:
        return {
            "valid": False,
            "status": "UNSUPPORTED_FORMAT",
            "extension": extension
        }

    return {
        "valid": True,
        "status": "VALID_DOCUMENT",
        "extension": extension
    }