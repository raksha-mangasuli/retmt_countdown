import { useEffect, useState } from "react";
import { BirthScreen } from "./screens/BirthScreen";
import { CountdownScreen } from "./screens/CountdownScreen";
import { LangSwitch } from "./components/LangSwitch";
import { loadProfile, saveProfile, type Profile } from "./lib/storage";
import { loadLang, saveLang, type Lang } from "./lib/i18n";

export function App() {
  const [profile, setProfile] = useState<Profile | null>(() => loadProfile());
  const [editing, setEditing] = useState(false);
  const [lang, setLang] = useState<Lang>(() => loadLang());

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  const showBirth = !profile || editing;

  return (
    <main className="page">
      <LangSwitch lang={lang} onChange={setLang} />
      <div className="stage">
        {showBirth ? (
          <BirthScreen
            lang={lang}
            initial={profile}
            onDone={(p) => {
              saveProfile(p);
              setProfile(p);
              setEditing(false);
            }}
            onCancel={profile ? () => setEditing(false) : undefined}
          />
        ) : (
          <CountdownScreen lang={lang} profile={profile} onEdit={() => setEditing(true)} />
        )}
      </div>
    </main>
  );
}
