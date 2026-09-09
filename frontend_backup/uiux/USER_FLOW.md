# ISCDP-26190 — User Flow

## Main Application Flow
LOGIN → DASHBOARD → DOCUMENTS → UPLOAD → FILE PROCESSING → OCR → AI SUMMARY → DOCUMENT STORED → DOCUMENT VIEWER → SEARCH → VIEW DOCUMENT → LOGOUT

---

## Authentication Flow
REGISTER → Enter Name → Enter Email → Enter Password → Confirm Password → Submit → Account Created → LOGIN

---

## Login Flow
LOGIN PAGE → Enter Email → Enter Password → POST /login → Authentication → Success → DASHBOARD
Failed Login → Show Error → Remain on Login Page

---

## Upload Flow
UPLOAD PAGE → Select PDF/Image → Validate File → POST /upload → File Storage → SHA-256 Hash → Database → OCR → Text Extraction → AI Summary → Document Processed → DOCUMENTS PAGE

---

## Search Flow
SEARCH PAGE → Enter Keyword → GET /search?q=keyword → Search OCR Text → Matching Documents → Display Results → Click View → DOCUMENT VIEWER

---

## Document Viewer Flow
DOCUMENTS → Select Document → GET /document/<id> → Document Details → Display Preview → Display OCR Text → Display AI Summary → Display File Hash → Display Integrity Status

---

## Logout Flow
USER → Logout → POST /logout → Session Cleared → LOGIN PAGE