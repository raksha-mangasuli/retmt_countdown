import type { Lang } from "../lib/i18n";

type Props = { lang: Lang; onChange: (l: Lang) => void };

export function LangSwitch({ lang, onChange }: Props) {
  return (
    <div className="lang" role="group" aria-label="Language / ಭಾಷೆ">
      <button
        type="button"
        className={lang === "en" ? "on" : ""}
        aria-pressed={lang === "en"}
        onClick={() => onChange("en")}
      >
        English
      </button>
      <button
        type="button"
        className={lang === "kn" ? "on" : ""}
        aria-pressed={lang === "kn"}
        lang="kn"
        onClick={() => onChange("kn")}
      >
        ಕನ್ನಡ
      </button>
    </div>
  );
}
