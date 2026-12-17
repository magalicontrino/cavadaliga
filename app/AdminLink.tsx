'use client';

import { INTENDANCE } from './intendance';
import { useI18n, type Lang } from './i18n';

/**
 * « ● Admin » — la porte de l'espace privé, sous le copyright.
 *
 * Mag voulait l'entrée a cet endroit precis, et dessinee comme sa voisine :
 * meme pastille, meme capitale espacee. Les deux lignes forment donc un bloc,
 * l'une sous l'autre sur tous les ecrans.
 *
 * ELLE OUVRE UNE AUTRE FENETRE. Mag : « il faut que ca ouvre une autre
 * fenetre pour remplir sur admin ». C'est le coeur de l'affaire, et j'avais
 * cherche trop loin : le site ne doit pas disparaitre derriere l'intendance.
 * Elle coche, elle note, elle revient — les deux restent ouverts cote a cote.
 *
 * La pastille mene DIRECTEMENT a l'application Apps Script, pas a la page
 * `/admin` du site : une page d'attente, meme d'une demi-seconde, n'a rien a
 * faire entre elle et sa propre maison. `/admin` reste en place pour
 * l'adresse qu'on tape de memoire ; d'ici, on saute l'etape.
 *
 * Le lien ne mene a rien de prive : c'est Google qui demande la connexion. Un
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
      href={INTENDANCE}
      target="_blank"
      rel="noopener noreferrer"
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
