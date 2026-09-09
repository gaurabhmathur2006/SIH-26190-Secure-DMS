# Security Module

This module handles security and integrity features for SIH 26190.

## Responsibilities

- File integrity verification
- SHA-256 document hashing
- Authentication architecture
- Role-based authorization
- Audit logging
- Secure configuration
- Security testing

## Current Implementation

### SHA-256 Hashing

The hashing module generates a SHA-256 fingerprint for uploaded documents.

File:

security/hashing/file_hash.py

### Verification

The generated hash can later be compared with a stored source hash to detect document modification.

## Planned Integration

Frontend
↓
Backend
↓
Security Validation
↓
Document Hash
↓
Database
↓
Audit Log

The security module will be integrated with the backend during later development.
## Authentication

JWT-based authentication is implemented in:

security/auth/jwt_handler.py

JWT contains:

- User ID
- Role
- Issued-at time
- Expiration time

## Authorization

Role-based access control is implemented using:

- ADMIN
- REVIEWER
- USER

Permissions include:

- DOCUMENT_UPLOAD
- DOCUMENT_SEARCH
- AI_QUERY
- HUMAN_REVIEW

## Permission Matrix

| Role | Upload | Search | AI Query | Human Review |
|------|--------|--------|----------|--------------|
| ADMIN | YES | YES | YES | YES |
| REVIEWER | NO | YES | YES | YES |
| USER | NO | YES | YES | NO |

## Testing

Authentication and authorization are tested using pytest.

Command:

python -m pytest security/tests
## Audit Logging

Audit logging tracks important system operations.

Tracked actions include:

- LOGIN
- DOCUMENT_UPLOAD
- DOCUMENT_VIEW
- DOCUMENT_SEARCH
- DOCUMENT_DOWNLOAD
- DOCUMENT_UPDATE
- DOCUMENT_DELETE
- AI_QUERY
- HUMAN_REVIEW

Each audit entry contains:

- User ID
- Action
- Document ID
- Additional details
- Timestamp

## Document Integrity Verification

Documents use SHA-256 hashes as digital fingerprints.

The system can compare:

Stored Hash
vs
Current File Hash

Matching hashes indicate that the file content has not changed since the stored hash was generated.

A mismatch indicates that the file requires further investigation.

## Current Status

Security prototype includes:

- SHA-256 hashing
- Hash verification
- JWT authentication
- Role-based authorization
- Permission checking
- Audit logging
- Automated security tests

## Future Backend Integration

The security module will later be connected to:

- Backend API
- PostgreSQL database
- Document upload workflow
- Persistent audit logs
- User authentication