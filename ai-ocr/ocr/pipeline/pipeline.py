import json

from ocr.input_validator import validate_file

from ocr.pipeline.document_loader import (
    load_pages
)

from ocr.pipeline.preprocess import (
    preprocess_image
)

from ocr.pipeline.extractor import (
    extract_text
)

from ocr.pipeline.classifier import (
    classify_document
)

from ocr.pipeline.entities import (
    extract_legal_entities
)


def process_document(
    file_path,
    case_id="CASE-2026-00125"
):

    # Step 1: Validate file
    validation = validate_file(
        file_path
    )

    if not validation["valid"]:
        return {
            "Case_ID": case_id,
            "Status": validation["status"]
        }

    try:
        # Step 2: Load pages
        pages = load_pages(
            file_path
        )

        page_text = []

        # Step 3: Process every page
        for page in pages:
            processed = preprocess_image(
                page
            )

            text = extract_text(
                processed
            )

            page_text.append(text)

        # Step 4: Combine page text
        raw_text = "\n\n".join(
            page_text
        ).strip()

        # Step 5: Classification
        document_type = classify_document(
            raw_text
        )

        # Step 6: Entity extraction
        entities = extract_legal_entities(
            raw_text
        )

        # Step 7: Final JSON
        return {
            "Case_ID": case_id,

            "Document_Classification":
                document_type,

            "Legal_Entities":
                entities,

            "OCR_Text":
                raw_text,

            "Pages_Processed":
                len(pages),

            "Status":
                "Successfully Processed"
        }

    except Exception as error:
        return {
            "Case_ID": case_id,

            "Status":
                "PROCESSING_ERROR",

            "Error":
                str(error)
        }


if __name__ == "__main__":

    result = process_document(
        "sample_fir.jpg"
    )

    print(
        json.dumps(
            result,
            indent=4,
            ensure_ascii=False
        )
    )