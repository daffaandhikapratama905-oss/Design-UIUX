from deep_translator import GoogleTranslator
from typing import List

def translate_lyrics(lines: List[str], target_lang: str = "id") -> List[str]:
    translator = GoogleTranslator(source="auto", target=target_lang)
    results = []
    for line in lines:
        clean = line.strip()
        if not clean:
            results.append("")
            continue
        try:
            results.append(translator.translate(clean))
        except Exception:
            results.append(clean)
    return results
