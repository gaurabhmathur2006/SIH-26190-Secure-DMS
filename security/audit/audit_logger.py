from datetime import datetime, timezone
from typing import Optional


class AuditLogger:
    """
    Security audit logger.

    Records important actions performed by users
    in the document management system.
    """

    ALLOWED_ACTIONS = {
        "LOGIN",
        "DOCUMENT_UPLOAD",
        "DOCUMENT_VIEW",
        "DOCUMENT_SEARCH",
        "DOCUMENT_DOWNLOAD",
        "DOCUMENT_UPDATE",
        "DOCUMENT_DELETE",
        "AI_QUERY",
        "HUMAN_REVIEW",
    }

    def __init__(self):
        self.logs = []

    def log(
        self,
        user_id: str,
        action: str,
        document_id: Optional[str] = None,
        details: Optional[dict] = None,
    ) -> dict:

        if action not in self.ALLOWED_ACTIONS:
            raise ValueError(
                f"Unsupported audit action: {action}"
            )

        entry = {
            "user_id": user_id,
            "action": action,
            "document_id": document_id,
            "details": details or {},
            "timestamp": datetime.now(
                timezone.utc
            ).isoformat(),
        }

        self.logs.append(entry)

        return entry

    def get_logs(self) -> list:
        return list(self.logs)

    def clear_logs(self) -> None:
        self.logs.clear()