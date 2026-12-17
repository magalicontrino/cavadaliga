'use client';

import { useEffect } from 'react';
import { useI18n, type Lang } from '../i18n';

/**
 * L'ADRESSE QUE MAG TAPE, ET QUI NE PEUT PAS CONTENIR LA PAGE.
 *
 * `cavadaliga.magalicontrino.com/admin` est l'adresse qu'elle a essayee
 * spontanement, et c'est la bonne : c'est celle dont on se souvient. Mais ce
 * site est un export statique, servi par GitHub Pages depuis un depot PUBLIC.
 * Il n'y a aucun serveur pour demander qui frappe a la porte : tout ce qui est
 * depose ici est lisible par n'importe qui, pour toujours, y compris dans
 * l'historique Git. L'intendance contient son code fiscal, des IBAN, des
 * montants, des numeros et l'adresse de la maison — elle ne peut pas y vivre.
 *
 * Donc cette page ne CONTIENT rien : elle RENVOIE. Elle tient l'adresse facile
 * d'un cote et l'application Apps Script de l'autre, et c'est Google qui
 * demande la connexion. Un visiteur de passage arrive sur un ecran de
 * connexion Google et s'arrete la ; Mag, deja connectee, ne voit qu'un
 * clignement.
 *
 * L'adresse de l'application est ecrite en clair ici, donc dans un depot
 * public. Ce n'est pas un secret : l'acces est « Moi uniquement », et
 * connaitre l'adresse ne donne rien a qui n'est pas elle.
 */
const INTENDANCE =
  'https://script.google.com/macros/s/AKfycbxy3CMl6O0Z1a64yxwDUM6Xw2p9YapqOF299pc_6_gwNiJjCb3sHePtEw-14aiux1mU/exec';

const MOTS: Record<Lang, { titre: string; texte: string; bouton: string; retour: string }> = {
  fr: {
    titre: 'Espace privé',
    texte: 'Redirection vers la page d’intendance. Elle ne s’ouvre qu’avec le compte Google de Mag.',
    bouton: 'Ouvrir l’intendance',
    retour: 'Retour à l’accueil',
  },
  it: {
    titre: 'Area privata',
    texte: 'Reindirizzamento alla pagina di gestione. Si apre solo con l’account Google di Mag.',
    bouton: 'Apri la gestione',
    retour: 'Torna alla home',
  },
  en: {
    titre: 'Private area',
    texte: 'Redirecting to the housekeeping page. It only opens with Mag’s Google account.',
    bouton: 'Open housekeeping',
    retour: 'Back to home',
  },
};

export default function Redirection() {
  const { lang } = useI18n();
  const m = MOTS[lang];

  /* Le renvoi part tout seul. `replace` et non `assign` : revenir en arriere
     depuis Google doit ramener d'ou l'on venait, pas rebondir ici sans fin. */
  useEffect(() => {
    window.location.replace(INTENDANCE);
  }, []);

  return (
    <main className="min-h-dvh flex items-center justify-center px-6 py-24">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[#e6296f] font-semibold">{m.titre}</p>
        <p className="mt-4 text-lg leading-relaxed">{m.texte}</p>
        {/* Le lien visible n'est pas un ornement : si le renvoi automatique est
            bloque (vieux navigateur, extension), c'est tout ce qui reste. */}
        <a
          href={INTENDANCE}
          className="mt-8 inline-block rounded-full bg-[#2e2d2d] px-6 py-3 text-sm font-semibold text-white"
        >
          {m.bouton}
        </a>
        <p className="mt-6">
          <a href="/" className="text-sm underline underline-offset-4 opacity-70">
            {m.retour}
          </a>
        </p>
      </div>
    </main>
  );
}
