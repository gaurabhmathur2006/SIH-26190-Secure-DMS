# ISCDP-26190 — UI/UX Specification

## 1. Login Screen
### Purpose
Allow authorized investigators to securely access the platform.

### Components
- ISCDP Logo
- Email / Username input
- Password input
- Login button
- Error message
- Loading indicator
- Register link

### User Flow
Enter credentials → Login → Authentication → Dashboard

---

## 2. Register Screen
### Components
- Full Name input
- Email input
- Password input
- Confirm Password input
- Register button
- Login link
- Validation messages

### Validation
- Name cannot be empty
- Email must be valid
- Password cannot be empty
- Password confirmation must match

---

## 3. Dashboard
### Components
- Sidebar
- Top navigation
- User information
- Total Cases card
- Total Documents card
- Recent Uploads card
- Recent Activity card
- Recent Cases
- Activity timeline

### Layout
Left: Sidebar
Right: Main dashboard content

---

## 4. Upload Screen
### Components
- Upload box
- Drag and Drop area
- Select File button
- Selected filename
- File type
- File size
- Upload button
- Upload progress
- Processing status
- Success message
- Error message

### Supported Files
- PDF
- JPG
- JPEG
- PNG

### User Flow
Select file → Upload → Server → OCR → AI Summary → Completed

---

## 5. Documents Screen
### Components
- Search bar
- Filter controls
- Document table
- Document ID
- Filename
- Upload date
- Processing status
- View button
- Download button

### Status
- Pending
- Processing
- Processed
- Failed

---

## 6. Search Screen
### Components
- Search input
- Search button
- Keyword filter
- Date filter
- File type filter
- Search results
- Clear filters button

### Result Information
- Document ID
- Filename
- Match information
- Upload date
- View button

---

## 7. Document Viewer
### Components
- Document title
- Document preview
- OCR text
- AI summary
- Document metadata
- File hash
- Integrity verification status
- Back button

### Layout
Left: Document Preview
Right:
- OCR Text
- AI Summary
- Metadata
- Integrity Status

---

## UI Principles
- Clean professional investigation-platform interface
- Consistent spacing
- Consistent buttons
- Clear typography
- High readability
- Responsive design
- Clear status indicators
- Error and loading states
- Accessible form controls