from pathlib import Path

import pytest

from security.hashing.file_hash import (
    calculate_sha256,
    verify_sha256,
)


def test_original_file_passes_integrity_check(tmp_path):

    file_path = Path(tmp_path) / "document.txt"

    file_path.write_text(
        "Original legal document content"
    )

    original_hash = calculate_sha256(
        str(file_path)
    )

    assert verify_sha256(
        str(file_path),
        original_hash
    )


def test_modified_file_fails_integrity_check(tmp_path):

    file_path = Path(tmp_path) / "document.txt"

    file_path.write_text(
        "Original legal document content"
    )

    original_hash = calculate_sha256(
        str(file_path)
    )

    file_path.write_text(
        "Modified legal document content"
    )

    assert not verify_sha256(
        str(file_path),
        original_hash
    )


def test_invalid_file_raises_error():

    with pytest.raises(FileNotFoundError):

        calculate_sha256(
            "file-that-does-not-exist.pdf"
        )