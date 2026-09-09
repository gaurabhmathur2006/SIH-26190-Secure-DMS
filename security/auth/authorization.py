from .jwt_handler import decode_access_token
from .permissions import Permission, has_permission
from .roles import Role


class AuthenticationError(Exception):
    pass


class AuthorizationError(Exception):
    pass


def authenticate_token(token: str) -> dict:
    """
    Validate JWT and return authenticated user information.
    """

    if not token:
        raise AuthenticationError("Authentication token is required.")

    try:
        payload = decode_access_token(token)
    except Exception as exc:
        raise AuthenticationError("Invalid or expired token.") from exc

    user_id = payload.get("sub")
    role_value = payload.get("role")

    if not user_id or not role_value:
        raise AuthenticationError("Invalid token payload.")

    try:
        role = Role(role_value)
    except ValueError as exc:
        raise AuthenticationError("Invalid user role.") from exc

    return {
        "user_id": user_id,
        "role": role,
    }


def require_permission(user: dict, permission: Permission) -> bool:
    """
    Check whether authenticated user has the required permission.
    """

    role = user.get("role")

    if not isinstance(role, Role):
        raise AuthorizationError("Invalid user role.")

    if not has_permission(role, permission):
        raise AuthorizationError(
            f"Permission denied: {permission.value}"
        )

    return True