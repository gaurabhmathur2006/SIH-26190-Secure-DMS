import pytest

from security.audit.audit_logger import AuditLogger


def test_document_upload_is_logged():

    logger = AuditLogger()

    entry = logger.log(
        user_id="user-001",
        action="DOCUMENT_UPLOAD",
        document_id="DOC-001",
        details={
            "file_name": "case_document.pdf"
        }
    )

    assert entry["user_id"] == "user-001"
    assert entry["action"] == "DOCUMENT_UPLOAD"
    assert entry["document_id"] == "DOC-001"


def test_search_is_logged():

    logger = AuditLogger()

    logger.log(
        user_id="user-002",
        action="DOCUMENT_SEARCH"
    )

    logs = logger.get_logs()

    assert len(logs) == 1
    assert logs[0]["action"] == "DOCUMENT_SEARCH"


def test_invalid_action_is_rejected():

    logger = AuditLogger()

    with pytest.raises(ValueError):
        logger.log(
            user_id="user-001",
            action="UNKNOWN_ACTION"
        )


def test_multiple_actions_are_logged():

    logger = AuditLogger()

    logger.log(
        user_id="admin-001",
        action="LOGIN"
    )

    logger.log(
        user_id="admin-001",
        action="DOCUMENT_UPLOAD",
        document_id="DOC-001"
    )

    logger.log(
        user_id="admin-001",
        action="DOCUMENT_VIEW",
        document_id="DOC-001"
    )

    assert len(logger.get_logs()) == 3