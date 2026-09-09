import hashlib
from pathlib import Path


def calculate_sha256(file_path: str) -> str:
    """
    Calculate SHA-256 hash of a file.

    Returns:
        str: hexadecimal SHA-256 hash
    """

    path = Path(file_path)

    if not path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")

    sha256 = hashlib.sha256()

    with path.open("rb") as file:
        while True:
            chunk = file.read(8192)

            if not chunk:
                break

            sha256.update(chunk)

    return sha256.hexdigest()


def verify_sha256(file_path: str, expected_hash: str) -> bool:
    """
    Verify whether a file matches the expected SHA-256 hash.
    """

    actual_hash = calculate_sha256(file_path)

    return actual_hash.lower() == expected_hash.lower()


if __name__ == "__main__":
    print("SHA-256 Hashing Module")
    print("Use calculate_sha256(file_path) to generate a hash.")