def classify_document(text):

    text_lower = text.lower()

    if (
        "fir" in text_lower
        or "first information report" in text_lower
    ):
        return "FIR / Police Report"

    if (
        "witness" in text_lower
        and "statement" in text_lower
    ):
        return "Witness Statement"

    if any(
        word in text_lower
        for word in [
            "court",
            "order",
            "judgement",
            "judgment",
            "petition"
        ]
    ):
        return "Court Document"

    if "forensic" in text_lower:
        return "Forensic Analysis Report"

    if "evidence" in text_lower:
        return "Evidence Document"

    return "General Case Document"