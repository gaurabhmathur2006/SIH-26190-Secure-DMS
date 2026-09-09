from pathlib import Path

from security.hashing.file_hash import (
    calculate_sha256,
    verify_sha256
)


def test_sha256_hashing(tmp_path):
    test_file = Path(tmp_path) / "test_document.txt"

    test_file.write_text(
        "SIH 26190 Secure Document Management System"
    )

    file_hash = calculate_sha256(str(test_file))

    assert len(file_hash) == 64
    assert verify_sha256(str(test_file), file_hash)


def test_hash_changes_when_file_changes(tmp_path):
    test_file = Path(tmp_path) / "test_document.txt"

    test_file.write_text("Original document")

    original_hash = calculate_sha256(str(test_file))

    test_file.write_text("Modified document")

    modified_hash = calculate_sha256(str(test_file))

    assert original_hash != modified_hash