from enum import Enum

from .roles import Role


class Permission(str, Enum):
    DOCUMENT_UPLOAD = "DOCUMENT_UPLOAD"
    DOCUMENT_SEARCH = "DOCUMENT_SEARCH"
    AI_QUERY = "AI_QUERY"
    HUMAN_REVIEW = "HUMAN_REVIEW"


ROLE_PERMISSIONS = {
    Role.ADMIN: {
        Permission.DOCUMENT_UPLOAD,
        Permission.DOCUMENT_SEARCH,
        Permission.AI_QUERY,
        Permission.HUMAN_REVIEW,
    },

    Role.REVIEWER: {
        Permission.DOCUMENT_SEARCH,
        Permission.AI_QUERY,
        Permission.HUMAN_REVIEW,
    },

    Role.USER: {
        Permission.DOCUMENT_SEARCH,
        Permission.AI_QUERY,
    },
}


def has_permission(role: Role, permission: Permission) -> bool:
    return permission in ROLE_PERMISSIONS.get(role, set())