# OCR Input Specification — SIH 26190

## Purpose

The OCR module processes legal and investigation documents
and converts them into searchable structured information.

## Supported Input Formats

- PDF
- JPG
- JPEG
- PNG

## Supported Document Types

- FIR / Police Report
- Witness Statement
- Court Document
- Forensic Analysis Report
- Evidence Document
- General Case Document

## Input Metadata

- Case ID
- Original File Name
- File Type
- Uploaded Document

## Processing Flow

Document
→ Input Validation
→ Document Loading
→ Pre-processing
→ OCR
→ Legal Entity Extraction
→ Document Classification
→ Structured JSON

## Image Processing

Image
→ Grayscale
→ Noise Reduction
→ Thresholding
→ OCR

## PDF Processing

PDF
→ PDF Pages
→ Page Rendering
→ Image Pre-processing
→ OCR
→ Combined Text

## Output

The OCR module returns structured JSON containing:

- Case ID
- Document Classification
- FIR Number
- Date
- IPC / Section information
- OCR Text
- Processing Status

## Architecture

Frontend
→ Backend
→ OCR Module
→ Structured JSON
→ Backend
→ Database