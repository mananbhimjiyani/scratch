import re

class TextCleaner:
    def __init__(self):
        pass

    def clean(self, text: str) -> str:
        """
        Removes PII, normalizes text.
        """
        # Remove phone numbers
        text = re.sub(r'\+?\d[\d -]{8,12}\d', '[PHONE]', text)
        
        # Remove email
        text = re.sub(r'\S+@\S+', '[EMAIL]', text)
        
        # Lowercase
        text = text.lower()
        
        # Remove special chars (keep basic punctuation)
        text = re.sub(r'[^a-zA-Z0-9\s.,]', '', text)
        
        return text

    def clean_batch(self, notes: list) -> list:
        return [self.clean(note) for note in notes]
