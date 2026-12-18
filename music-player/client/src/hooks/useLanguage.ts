import { useState } from "react";
import { translations, type Language } from "../data/translations";

export function useLanguage() {
  const [lang, setLang] = useState<Language>("id");
  const toggleLang = () => setLang((prev) => (prev === "id" ? "en" : "id"));
  return { lang, t: translations[lang], toggleLang };
}
