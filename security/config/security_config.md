# Security Configuration

## Project

SIH 26190 - Secure Digital Document Management System

## Security Goals

The security layer is responsible for:

1. Document integrity
2. Authentication
3. Authorization
4. Secure file handling
5. Audit logging
6. Security event tracking

## Document Integrity

Every uploaded document should have a SHA-256 hash.

Example:

Document
↓
SHA-256
↓
Source Hash

The source hash can be stored with the document metadata.

## Authentication

Authenticated users should be identified using a secure authentication mechanism.

JWT can be used for API authentication.

## Authorization

The system should use role-based access control.

Initial roles:

- ADMIN
- REVIEWER
- USER

## Audit Logging

Important document operations should be recorded.

Examples:

- LOGIN
- DOCUMENT_UPLOAD
- DOCUMENT_VIEW
- DOCUMENT_SEARCH
- DOCUMENT_DOWNLOAD
- DOCUMENT_UPDATE
- DOCUMENT_DELETE
- AI_QUERY

## File Security

Allowed document types:

- PDF
- PNG
- JPG
- JPEG

Uploaded files should have:

- File type validation
- File size validation
- Unique stored filename
- Integrity hash

## Secrets

Sensitive credentials must not be stored directly in source code.

Examples:

- JWT secret
- Database credentials
- API keys

These should be stored in environment variables.

## GitHub Security

The following must not be committed:

- .env
- API keys
- passwords
- private credentials
- uploaded documents
- temporary files