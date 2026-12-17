'use client';

import { withBase } from './data';
import { useI18n, type Lang } from './i18n';

/**
 * « ● Admin » — la porte de l'espace privé, sous le copyright.
 *
 * Mag voulait l'entrée a cet endroit precis, et dessinee comme sa voisine :
 * meme pastille, meme capitale espacee. Les deux lignes forment donc un bloc,
 * l'une sous l'autre sur tous les ecrans.
 *
 * Le lien ne mene a rien de prive : `/admin` est une page qui renvoie vers
 * l'application Apps Script, et c'est Google qui demande la connexion. Un
 * visiteur qui clique par curiosite tombe sur un ecran de connexion et
 * s'arrete la. Rien a cacher ici, donc, et rien a proteger : le mot peut etre
 * visible.
 *
 * `title` est traduit, mais pas le mot lui-meme : « Admin » s'ecrit pareil en
 * italien, en francais et en anglais.
 */
const TITRES: Record<Lang, string> = {
  fr: "Espace privé — demande la connexion Google de Mag",
  it: "Area privata — richiede l'accesso Google di Mag",
  en: "Private area — asks for Mag's Google sign-in",
};

export default function AdminLink() {
  const { lang } = useI18n();
  return (
    <a
      href={withBase('/admin')}
      title={TITRES[lang]}
      className="cava-navlink group flex items-center gap-2 uppercase tracking-[0.16em]"
    >
      <span
        className="block h-[10px] w-[10px] shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
        style={{ background: 'var(--cava-ink)' }}
        aria-hidden
      />
      Admin
    </a>
  );
}
