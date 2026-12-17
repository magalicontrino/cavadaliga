import type { Metadata, Viewport } from 'next';
import './globals.css';
import './theme.css';
import { LanguageProvider } from './i18n';
import Assistant from './Assistant';

/**
 * Le viewport, avec `interactiveWidget: 'resizes-content'`.
 *
 * C'est LE reglage qui rend le chat utilisable au clavier sur telephone, et il
 * manquait. Sans lui, quand le clavier virtuel monte, le viewport de mise en
 * page ne bouge pas : une boite `fixed` ancree en bas reste plantee derriere
 * le clavier, et `100vh`/`bottom-0` visent une hauteur qui n'existe plus a
 * l'ecran. Je compensais ca a la main en JS — un bricolage que je n'ai jamais
 * pu verifier contre un vrai clavier.
 *
 * `resizes-content` demande au navigateur de RETRECIR la page quand le clavier
 * apparait (iOS 16+, Chrome Android). Du coup `dvh` et `fixed bottom` suivent
 * tout seuls : la boite se pose au-dessus du clavier sans une ligne de JS. La
 * gestion manuelle reste en repli pour les vieux iOS, ou elle ne fait rien des
 * que le navigateur s'en charge.
 */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  interactiveWidget: 'resizes-content',
  // La barre d'etat prend la couleur de l'en-tete : pose sur l'ecran d'accueil,
  // le site s'ouvre d'un seul tenant au lieu de flotter dans un cadre clair.
  themeColor: '#2e2d2d',
};

export const metadata: Metadata = {
  title: "Cava d'Aliga — un village du sud-est de la Sicile",
  // Ce texte est ce que montrent Google et les apercus de partage. Il disait
  // « Location d'un appartement » : le site n'annonce rien, ne loue rien et
  // n'affiche aucun prix — c'est la maison de famille et son mode d'emploi pour
  // ceux qu'on y accueille. Le premier mot qu'on lit ne doit pas mentir.
  description:
    "La maison de famille à Cava d'Aliga, hameau marin de Scicli, province de Raguse. Infos pratiques, nos adresses, la région et le voyage — pour ceux qu'on y accueille.",
  /*
   * POSE SUR L'ECRAN D'ACCUEIL, LE SITE S'OUVRE COMME UNE APPLICATION.
   * `capable` est ce qui dit a iOS d'ouvrir l'icone en plein ecran, sans barre
   * d'adresse ni onglets ; `title` est le nom ecrit sous l'icone, qui serait
   * sinon le titre complet de la page, tronque au milieu d'un mot.
   * Le manifeste (app/manifest.ts) fait le meme travail cote Android, et Next
   * pose son <link rel="manifest"> tout seul.
   */
  appleWebApp: {
    capable: true,
    title: "Cava d'Aliga",
    statusBarStyle: 'default',
  },
  /*
   * LA BALISE QUE NEXT N'ECRIT PLUS. `appleWebApp.capable` produit desormais la
   * balise normalisee `mobile-web-app-capable` et plus l'ancienne, prefixee
   * `apple-`. Safari recent lit le manifeste et ouvre bien en plein ecran, mais
   * les iPhone d'avant iOS 16.4 ne connaissent QUE l'ancienne : sans elle, le
   * site se pose sur l'ecran d'accueil comme un simple marque-page, avec la
   * barre d'adresse. On garde donc les deux. Deux balises ne se contredisent
   * pas, et c'est le genre de detail qu'on ne peut pas tester ici.
   */
  other: { 'apple-mobile-web-app-capable': 'yes' },
};

/*
 * MESURE D'AUDIENCE — GoatCounter, anonyme et SANS COOKIES (donc sans bandeau
 * de consentement, RGPD-compatible). Elle compte les visites, leur date/heure,
 * le pays approximatif et les pages vues — jamais l'identite de quelqu'un :
 * un site public ne peut pas savoir QUI vient, seulement COMBIEN et QUAND.
 *
 * Elle ne s'active QUE si un code est renseigne ci-dessous. Vide = rien n'est
 * charge, rien n'est envoye. Pour l'activer : creer un compte gratuit sur
 * goatcounter.com en choisissant un code (par ex. « cavadaliga »), puis
 * ecrire ce meme code ici. Les stats se lisent ensuite sur
 * https://<code>.goatcounter.com.
 *
 * La mesure ne voit que les visites POSTERIEURES a son activation : elle ne
 * peut rien dire des visites passees, qui n'ont jamais ete enregistrees.
 */
const GOATCOUNTER_CODE = 'cavadaliga';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <LanguageProvider>
          <div className="cava-root min-h-screen">
            {children}
            {/* « Demander » vit ici, hors des pages : la question se pose
                d'ou qu'on soit, et sur place c'est souvent la seule chose
                qu'on veut faire. */}
            <Assistant />
          </div>
        </LanguageProvider>
        {GOATCOUNTER_CODE ? (
          <script
            data-goatcounter={`https://${GOATCOUNTER_CODE}.goatcounter.com/count`}
            async
            src="//gc.zgo.at/count.js"
          />
        ) : null}
      </body>
    </html>
  );
}
