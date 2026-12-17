import type { Metadata } from 'next';
import { INTENDANCE } from '../intendance';

/**
 * `/admin` — l'adresse dont on se souvient, et rien d'autre.
 *
 * ELLE NE DOIT PAS SE VOIR. La premiere version affichait un petit ecran
 * « Espace prive — redirection en cours » avant de partir : Mag l'a vu et
 * n'en voulait pas, a juste titre. On ne met pas une page d'attente entre
 * quelqu'un et sa propre maison.
 *
 * Le renvoi part donc d'un script ECRIT DANS LE CORPS DE LA PAGE, qui
 * s'execute pendant que le navigateur lit le HTML — avant le premier
 * affichage, et sans attendre que React s'installe. C'est ce qui fait la
 * difference entre un clignement et une page.
 *
 * `replace` et non `assign` : revenir en arriere depuis Google doit ramener
 * d'ou l'on venait, pas rebondir ici sans fin.
 *
 * Ce qui reste visible dessous n'est la que si le script ne part pas
 * (JavaScript coupe, extension trop zelee) : un lien nu, sans decor, parce
 * qu'alors c'est tout ce qu'il y a.
 *
 * Pourquoi la page ne CONTIENT pas l'intendance : ce site est un export
 * statique servi par GitHub Pages depuis un depot public. Aucun serveur ne
 * demande qui frappe, et tout ce qu'on depose ici est lisible par n'importe
 * qui, pour toujours.
 */
export const metadata: Metadata = {
  title: "Espace privé — Cava d'Aliga",
  robots: { index: false, follow: false },
};

export default function Admin() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(INTENDANCE)})`,
        }}
      />
      <main style={{ padding: '4rem 1.5rem', fontSize: '0.95rem' }}>
        <a href={INTENDANCE}>Ouvrir l’intendance</a>
      </main>
    </>
  );
}
