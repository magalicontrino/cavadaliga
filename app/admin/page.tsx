import type { Metadata } from 'next';
import Redirection from './Redirection';

/**
 * `/admin` — l'adresse facile vers l'espace prive.
 *
 * Elle ne sert qu'a renvoyer (voir Redirection.tsx, qui explique pourquoi la
 * page elle-meme ne peut pas vivre ici). Composant serveur pour une seule
 * raison : pouvoir poser `robots`. Un export statique n'a pas de robots.txt
 * genere, et cette adresse n'a rien a faire dans un moteur de recherche —
 * pas parce qu'elle est secrete, mais parce qu'un resultat « Espace prive »
 * sous le nom du site n'apprend rien a personne et invite a frapper.
 */
export const metadata: Metadata = {
  title: "Espace privé — Cava d'Aliga",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return <Redirection />;
}
