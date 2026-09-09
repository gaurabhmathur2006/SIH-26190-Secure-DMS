import os

import pytest

from security.auth.authorization import (
    AuthenticationError,
    AuthorizationError,
    authenticate_token,
    require_permission,
)
from security.auth.jwt_handler import create_access_token
from security.auth.permissions import Permission
from security.auth.roles import Role

@pytest.fixture(autouse=True)
def jwt_secret():
    os.environ["JWT_SECRET"] = "super-secret-key-for-sih-26190-testing-32-bytes!"


def test_admin_token_authentication():

    token = create_access_token(
        user_id="user-001",
        role=Role.ADMIN
    )

    user = authenticate_token(token)

    assert user["user_id"] == "user-001"
    assert user["role"] == Role.ADMIN


def test_admin_has_upload_permission():

    token = create_access_token(
        user_id="admin-001",
        role=Role.ADMIN
    )

    user = authenticate_token(token)

    assert require_permission(
        user,
        Permission.DOCUMENT_UPLOAD
    )


def test_user_cannot_upload():

    token = create_access_token(
        user_id="user-001",
        role=Role.USER
    )

    user = authenticate_token(token)

    with pytest.raises(AuthorizationError):
        require_permission(
            user,
            Permission.DOCUMENT_UPLOAD
        )


def test_user_can_search():

    token = create_access_token(
        user_id="user-001",
        role=Role.USER
    )

    user = authenticate_token(token)

    assert require_permission(
        user,
        Permission.DOCUMENT_SEARCH
    )


def test_invalid_token():

    with pytest.raises(AuthenticationError):
        authenticate_token("invalid-token")