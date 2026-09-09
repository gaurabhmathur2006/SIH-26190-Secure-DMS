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