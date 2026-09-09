import re


def extract_legal_entities(text):

    fir_pattern = (
        r'(?:FIR\s*(?:NO|NUMBER|\.|#)?'
        r'|CASE\s*(?:NO|NUMBER|\.|#)?)'
        r'\s*[:.-]?\s*([A-Z0-9/-]+)'
    )

    date_pattern = (
        r'\b\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}\b'
    )

    section_pattern = (
        r'(?:SEC(?:TION)?|IPC)'
        r'\s*[:.-]?\s*(\d+[A-Z]?)'
    )

    fir_match = re.search(
        fir_pattern,
        text,
        re.IGNORECASE
    )

    date_match = re.search(
        date_pattern,
        text
    )

    sections = re.findall(
        section_pattern,
        text,
        re.IGNORECASE
    )

    return {
        "FIR_Number":
            fir_match.group(1)
            if fir_match
            else "Not Specified",

        "Date_Found":
            date_match.group(0)
            if date_match
            else "Not Specified",

        "IPC_Sections":
            sorted(set(sections))
            if sections
            else ["None Detected"]
    }