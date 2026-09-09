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
## Integrity Verification Workflow

When a document is uploaded:

1. Validate the file.
2. Calculate SHA-256 hash.
3. Store the hash with document metadata.
4. Process the document.
5. During later verification, calculate the current hash again.
6. Compare the current hash with the stored source hash.
7. If hashes match, the document passes integrity verification.
8. If hashes differ, flag the document for investigation.

## Audit Workflow

Important security-sensitive actions should generate audit records.

Example:

User
↓
Action
↓
Audit Logger
↓
User ID + Action + Document ID + Timestamp + Details
↓
Audit Storage

The current prototype uses an in-memory logger.
Persistent database storage will be added during backend integration.