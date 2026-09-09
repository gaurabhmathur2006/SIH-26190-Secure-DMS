import sys
import os

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from ocr.input_validator import validate_file


def test_supported():

    result = validate_file(
        "sample.jpg"
    )

    assert result["valid"] is True


def test_unsupported():

    result = validate_file(
        "sample.txt"
    )

    assert result["valid"] is False

    assert (
        result["status"]
        == "UNSUPPORTED_FORMAT"
    )


if __name__ == "__main__":

    print(
        validate_file(
            "sample.jpg"
        )
    )

    print(
        validate_file(
            "sample.txt"
        )
    )