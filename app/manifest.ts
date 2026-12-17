import type { MetadataRoute } from 'next';

/*
 * LE SITE COMME UNE APPLICATION. Mag : « j'aimerais que je puisse le mettre sur
 * mon telephone aussi comme une application ».
 *
 * Ce fichier suffit pour ca. Avec un manifeste, « Ajouter a l'ecran d'accueil »
 * ne pose plus un marque-page mais une vraie icone qui ouvre le site PLEIN
 * ECRAN, sans barre d'adresse ni onglets : a l'usage, c'est une application.
 * Android le propose de lui-meme ; sur iPhone, ca passe par le bouton Partager.
 *
 * `start_url: '/'` et non la page du moment : on veut que l'icone ramene
 * toujours a l'accueil, comme une application, pas la ou on se trouvait quand
 * on l'a posee.
 *
 * CE QU'IL NE FAIT PAS, ET IL FAUT LE DIRE : un manifeste n'apporte NI
 * notifications NI consultation hors connexion. Les notifications demandent un
 * service worker et un serveur qui pousse ; hors connexion, un cache. Le site
 * est hebergeable partout et n'a aucun serveur : on ne va pas pretendre le
 * contraire pour la ligne de plus. Les rappels de l'intendance passent par
 * l'agenda, qui sonne deja dans la poche.
 *
 * `output: 'export'` ecrit ce manifeste dans /out au build : rien a servir
 * dynamiquement.
 */
// Sans cette ligne, `output: 'export'` refuse de construire : Next traite une
// route de metadonnees comme dynamique par defaut, et un export statique n'a
// personne pour l'executer a la demande.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cava d'Aliga",
    short_name: "Cava d'Aliga",
    description:
      "La maison de famille à Cava d'Aliga, hameau marin de Scicli. Infos pratiques, nos adresses, la région et le voyage.",
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    // Le blanc cassé du site, pour que l'écran de lancement ne flashe pas.
    background_color: '#faf7f2',
    // La barre d'état prend la couleur de l'en-tête : l'application paraît
    // d'un seul tenant au lieu de flotter dans un cadre de navigateur.
    theme_color: '#2e2d2d',
    lang: 'fr',
    categories: ['travel', 'lifestyle'],
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
