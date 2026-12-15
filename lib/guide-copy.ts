// Copy for the "IPTV guide" section (components/SeoGuide.tsx), kept beside the dictionary in lib/i18n.ts (en/fr, same shape).
// Plain text only: links are described in `links` and rendered by the component; plan prices are
// never written here, they come from the Sanity plans (block kind "plans").

export type GuideRoute = "/#plans" | "/faq" | "/blog" | "/contact" | "/contact?trial=24h";
/** Renders as `<p>{lead} <a>{anchor}</a>{tail}</p>`. */
export type GuideLink = { to: GuideRoute; lead: string; anchor: string; tail: string };
export type GuideBlock =
  | { kind: "p"; text: string }
  | { kind: "ul" | "ol"; items: readonly string[] }
  | { kind: "plans" }
  | { kind: "links"; links: readonly GuideLink[] };
export type Guide = {
  title: string;
  intro: string;
  sections: readonly { title: string; blocks: readonly GuideBlock[] }[];
  closing: { text: string; links: readonly GuideLink[] };
};

const fr: Guide = {
  title: "Guide complet de l’IPTV au Québec et au Canada",
  intro:
    "Vous hésitez à passer à la télé par Internet? Ce guide répond aux questions que se posent le plus souvent les abonnés d’ici : comment ça fonctionne, quel appareil utiliser, quelle vitesse de connexion prévoir et quoi faire en cas de pépin.",
  sections: [
    {
      title: "C’est quoi l’IPTV et comment ça fonctionne ?",
      blocks: [
        {
          kind: "p",
          text: "IPTV est l’abréviation d’Internet Protocol Television. Au lieu d’arriver par un câble coaxial ou une antenne, le signal télé voyage par votre connexion Internet, comme une vidéo en ligne. Si vous vous demandez « IPTV, c’est quoi? », retenez ceci : c’est une façon de regarder des chaînes en direct, des sports, des films et des séries sur n’importe quel appareil branché à Internet.",
        },
        {
          kind: "p",
          text: "Concrètement, le fonctionnement est simple. Votre fournisseur vous transmet des identifiants ou un lien de configuration. Vous les entrez dans une application compatible, installée sur votre téléviseur, votre boîtier ou votre cellulaire, et la liste des chaînes s’affiche. Pas de câblage, pas de technicien à la maison, pas de décodeur à rapporter. En une phrase : un serveur envoie la vidéo en continu, votre appareil la décode et l’affiche en temps réel.",
        },
      ],
    },
    {
      title: "Comment choisir le meilleur IPTV au Québec",
      blocks: [
        {
          kind: "p",
          text: "Il n’existe pas de classement officiel du meilleur IPTV au Québec, mais quelques critères aident à comparer sans se faire piéger. Le premier est la fiabilité : un IPTV fiable diffuse sans saccades aux heures de pointe, le soir et la fin de semaine, quand tout le monde est devant son écran.",
        },
        {
          kind: "ul",
          items: [
            "Un IPTV stable : demandez un essai gratuit et testez-le à différentes heures, pas seulement en après-midi.",
            "Un soutien joignable : un service qui répond rapidement par WhatsApp ou par courriel, en français, vaut mieux qu’un petit rabais.",
            "Une offre claire : durée, nombre de connexions et prix affichés en dollars canadiens, sans frais cachés.",
            "Une installation expliquée : le fournisseur doit vous guider pas à pas pour chaque appareil.",
          ],
        },
        {
          kind: "p",
          text: "Méfiez-vous des offres à prix dérisoire, sans essai et sans coordonnées. Chez IPTV Pro, vous pouvez vérifier la qualité avant de choisir un forfait.",
        },
        {
          kind: "links",
          links: [
            { to: "/contact?trial=24h", lead: "Pour essayer le service avant de vous abonner,", anchor: "demandez votre test gratuit de 24 heures", tail: "." },
          ],
        },
      ],
    },
    {
      title: "Appareils compatibles : Firestick, Smart TV, Android, iPhone",
      blocks: [
        {
          kind: "p",
          text: "Un des grands avantages de l’IPTV est qu’elle fonctionne sur la plupart des appareils déjà à la maison. L’IPTV sur Firestick est l’un des choix les plus populaires : la clé Fire TV Stick se branche à la prise HDMI du téléviseur, coûte peu et permet d’installer facilement les applications nécessaires.",
        },
        {
          kind: "p",
          text: "Vous avez une télé récente? L’IPTV sur Smart TV est possible sur la plupart des modèles : il suffit habituellement de chercher un lecteur IPTV dans la boutique d’applications du téléviseur. C’est le cas, entre autres, pour une IPTV sur Samsung TV. Si le modèle est trop ancien ou trop limité, une clé de diffusion règle le problème.",
        },
        {
          kind: "p",
          text: "Un boîtier IPTV, c’est-à-dire un petit boîtier Android branché au téléviseur, convient aussi très bien et offre une interface pensée pour la télécommande. Sur les téléphones et tablettes Android, ainsi que sur iPhone et iPad, il suffit d’installer une application compatible.",
        },
        {
          kind: "p",
          text: "Et si votre télé n’est pas connectée à Internet? L’IPTV sur une télé non connectée reste possible : branchez une clé ou un boîtier à l’entrée HDMI. Le téléviseur ne sert alors que d’écran, et c’est l’appareil externe qui reçoit le signal par Wi-Fi ou par câble réseau.",
        },
      ],
    },
    {
      title: "Applications recommandées : IPTV Smarters Pro et TiviMate",
      blocks: [
        {
          kind: "p",
          text: "Une fois l’appareil choisi, il faut une application pour lire le contenu. Votre abonnement ne dépend pas d’une application en particulier : n’importe quel lecteur IPTV compatible fait le travail, et vous pouvez en essayer plusieurs pour trouver celui qui vous convient.",
        },
        {
          kind: "p",
          text: "IPTV Smarters Pro est souvent recommandée aux débutants. Son interface est simple, elle accepte les identifiants de connexion et elle existe pour plusieurs systèmes, dont Android, iOS et certains téléviseurs.",
        },
        {
          kind: "p",
          text: "TiviMate est apprécié des utilisateurs plus avancés sur Android et Fire TV. Il propose un guide horaire clair, des favoris et un classement personnalisable des chaînes. Certaines fonctions avancées sont offertes dans une version payante de l’application, vendue séparément de votre abonnement.",
        },
        {
          kind: "p",
          text: "Quelle que soit votre préférence, téléchargez l’application uniquement depuis la boutique officielle de votre appareil.",
        },
      ],
    },
    {
      title: "Wi-Fi ou Ethernet ? Vitesse Internet recommandée",
      blocks: [
        {
          kind: "p",
          text: "La question « IPTV : Wi-Fi ou Ethernet? » revient souvent, et la réponse est simple : quand c’est possible, choisissez le câble Ethernet. Il offre une connexion plus stable que le Wi-Fi, moins sensible aux murs, aux appareils voisins et aux heures d’affluence. C’est le meilleur réflexe pour un téléviseur ou un boîtier installé près du routeur.",
        },
        {
          kind: "p",
          text: "Le Wi-Fi reste tout à fait acceptable si le signal est bon. Rapprochez le routeur de l’appareil, privilégiez la bande 5 GHz.",
        },
        { kind: "p", text: "Pour la vitesse Internet recommandée, comptez par écran :" },
        {
          kind: "ul",
          items: ["en HD : au moins 10 Mbps;", "en 4K : au moins 25 Mbps."],
        },
        {
          kind: "p",
          text: "Ces valeurs s’additionnent si plusieurs écrans fonctionnent en même temps. Faites un test de vitesse sur l’appareil lui-même, pas seulement sur votre ordinateur : c’est ce résultat qui compte.",
        },
      ],
    },
    {
      title: "Combien de connexions et quel forfait choisir ?",
      blocks: [
        {
          kind: "p",
          text: "Avant de souscrire un abonnement IPTV, comptez les écrans qui serviront en même temps : la télé du salon, celle de la chambre, le cellulaire d’un membre de la famille. Une connexion correspond à un écran qui regarde en même temps. Si vous êtes seul, une seule suffit; une famille en voudra davantage. Vérifiez le nombre de connexions de chaque forfait sur sa fiche.",
        },
        {
          kind: "p",
          text: "Côté durée, les forfaits sont offerts pour 1, 3, 6 et 12 mois. Les prix ci-dessous sont en dollars canadiens et viennent directement de nos fiches de forfaits :",
        },
        { kind: "plans" },
        {
          kind: "p",
          text: "Un forfait plus long permet de renouveler moins souvent, alors qu’un forfait d’un mois sert à confirmer que tout fonctionne chez vous avant de vous engager davantage.",
        },
        {
          kind: "links",
          links: [{ to: "/#plans", lead: "Comparez chaque offre en détail dans nos", anchor: "forfaits d’abonnement IPTV", tail: "." }],
        },
      ],
    },
    {
      title: "Que faire si l’IPTV coupe ou ne fonctionne plus ?",
      blocks: [
        {
          kind: "p",
          text: "Même un service bien conçu peut avoir un moment de faiblesse, et la cause se trouve souvent à la maison plutôt que chez le fournisseur. Si votre IPTV ne fonctionne plus, suivez ces vérifications dans l’ordre :",
        },
        {
          kind: "ol",
          items: [
            "Fermez l’application, puis redémarrez l’appareil. C’est l’étape la plus efficace.",
            "Débranchez le routeur quelques instants, puis rebranchez-le.",
            "Vérifiez que vos autres appareils accèdent normalement à Internet et refaites un test de vitesse.",
            "Passez du Wi-Fi à l’Ethernet, ou rapprochez l’appareil du routeur.",
            "Mettez l’application à jour et vérifiez la date et l’heure de l’appareil.",
          ],
        },
        {
          kind: "p",
          text: "Si votre IPTV est bloqué, il arrive qu’un VPN ou un réseau restreint en soit la cause : essayez sans VPN pour voir la différence.",
        },
        {
          kind: "links",
          links: [
            { to: "/faq", lead: "Si rien ne change, consultez la", anchor: "foire aux questions sur l’IPTV", tail: "," },
            { to: "/contact", lead: "ou", anchor: "écrivez à notre équipe de soutien", tail: "." },
          ],
        },
      ],
    },
  ],
  closing: {
    text: "Bien choisis, l’appareil, l’application et la connexion rendent l’IPTV simple à installer et agréable à utiliser. Prêt à commencer? Consultez nos forfaits, lisez la foire aux questions ou parcourez le blogue pour approfondir.",
    links: [
      { to: "/#plans", lead: "", anchor: "Voir les forfaits IPTV", tail: "" },
      { to: "/faq", lead: "", anchor: "Lire la FAQ", tail: "" },
      { to: "/blog", lead: "", anchor: "Parcourir le blogue", tail: "" },
    ],
  },
};

const en: Guide = {
  title: "The Complete IPTV Guide for Canada and Quebec",
  intro:
    "Thinking about switching to TV over the internet? This guide answers the questions subscribers here ask most often: how it works, which device to use, how much internet speed you need and what to do when something goes wrong.",
  sections: [
    {
      title: "What is IPTV and how does it work?",
      blocks: [
        {
          kind: "p",
          text: "IPTV stands for Internet Protocol Television. Instead of arriving through a coaxial cable or an antenna, the TV signal travels over your internet connection, like an online video. If you are asking “what is IPTV?”, the short answer is this: it is a way to watch live channels, sports, movies and series on any device connected to the internet.",
        },
        {
          kind: "p",
          text: "In practice, it is simple. Your provider sends you login details or a setup link. You enter them in a compatible app on your TV, box or phone, and the channel list appears. No wiring, no technician visit, no set-top box to return. If you wonder how IPTV works in one sentence: a server streams the video, and your device decodes and displays it in real time.",
        },
      ],
    },
    {
      title: "How to choose the best IPTV in Canada",
      blocks: [
        {
          kind: "p",
          text: "There is no official ranking of the best IPTV in Canada, but a few criteria help you compare without getting caught out. The first is reliability: a reliable IPTV plays without stuttering at peak times, in the evening and on weekends, when everyone is in front of a screen.",
        },
        {
          kind: "ul",
          items: [
            "A stable IPTV: ask for a free trial and test it at different times of day, not only in the afternoon.",
            "Reachable support: a service that answers quickly by WhatsApp or email is worth more than a small discount.",
            "A clear offer: duration, number of connections and price shown in Canadian dollars, with no hidden fees.",
            "Explained setup: the provider should guide you step by step for each device.",
          ],
        },
        {
          kind: "p",
          text: "Be wary of rock-bottom prices with no trial and no contact details. With IPTV Pro, you can check the quality before choosing a plan.",
        },
        {
          kind: "links",
          links: [{ to: "/contact?trial=24h", lead: "To try the service before you subscribe,", anchor: "request your free 24-hour test", tail: "." }],
        },
      ],
    },
    {
      title: "Compatible devices: Firestick, Smart TV, Android, iPhone",
      blocks: [
        {
          kind: "p",
          text: "One of the big advantages of IPTV is that it runs on most devices you already own. IPTV on a Firestick is one of the most popular choices: the Fire TV Stick plugs into the TV’s HDMI port, costs little and makes it easy to install the apps you need.",
        },
        {
          kind: "p",
          text: "Have a recent TV? IPTV on a Smart TV works on most models: you usually just search for an IPTV player in the TV’s app store. That includes IPTV on a Samsung TV. If the model is too old or too limited, a streaming stick solves the problem.",
        },
        {
          kind: "p",
          text: "An IPTV box, meaning a small Android box connected to the TV, also works very well and offers an interface designed for the remote. On Android phones and tablets, as well as on iPhone and iPad, you only need to install a compatible app.",
        },
        {
          kind: "p",
          text: "What if your TV is not connected to the internet? IPTV on a non-connected TV is still possible: plug a stick or box into the HDMI input. The TV then acts only as a screen, and the external device receives the signal over Wi-Fi or a network cable.",
        },
      ],
    },
    {
      title: "Recommended apps: IPTV Smarters Pro and TiviMate",
      blocks: [
        {
          kind: "p",
          text: "Once you have a device, you need an app to play the content. Your subscription does not depend on one particular app: any compatible IPTV player will do the job, and you can try several to find the one you like.",
        },
        {
          kind: "p",
          text: "IPTV Smarters Pro is often recommended for beginners. Its interface is simple, it accepts login details and it exists for several systems, including Android, iOS and some TVs.",
        },
        {
          kind: "p",
          text: "TiviMate is popular with more advanced users on Android and Fire TV. It offers a clear programme guide, favourites and customizable channel sorting. Some advanced features come in a paid version of the app, sold separately from your subscription.",
        },
        {
          kind: "p",
          text: "Whichever you prefer, download the app only from your device’s official store.",
        },
      ],
    },
    {
      title: "Wi-Fi or Ethernet? Recommended internet speed",
      blocks: [
        {
          kind: "p",
          text: "“IPTV: Wi-Fi or Ethernet?” is a common question, and the answer is simple: whenever you can, choose an Ethernet cable. It gives a more stable connection than Wi-Fi, which is more sensitive to walls, nearby devices and busy hours. It is the best habit for a TV or box set up near the router.",
        },
        {
          kind: "p",
          text: "Wi-Fi is still perfectly fine if the signal is good. Move the router closer to the device, favour the 5 GHz band.",
        },
        { kind: "p", text: "For the recommended internet speed, plan per screen:" },
        { kind: "ul", items: ["for HD: at least 10 Mbps;", "for 4K: at least 25 Mbps."] },
        {
          kind: "p",
          text: "These figures add up when several screens run at the same time. Run a speed test on the device itself, not only on your computer: that is the result that counts.",
        },
      ],
    },
    {
      title: "How many connections and which plan should you choose?",
      blocks: [
        {
          kind: "p",
          text: "Before you take out an IPTV subscription, count the screens that will be used at the same time: the living-room TV, the bedroom TV, a family member’s phone. One connection means one screen watching at a time. If you live alone, a single connection is enough; a family will want more. Check the number of connections for each plan on its page.",
        },
        {
          kind: "p",
          text: "As for duration, plans are available for 1, 3, 6 and 12 months. The prices below are in Canadian dollars and come straight from our plan pages:",
        },
        { kind: "plans" },
        {
          kind: "p",
          text: "A longer plan means fewer renewals, while a one-month plan lets you confirm that everything works at home before you commit further.",
        },
        {
          kind: "links",
          links: [{ to: "/#plans", lead: "Compare each offer in detail in our", anchor: "IPTV subscription plans", tail: "." }],
        },
      ],
    },
    {
      title: "What to do if IPTV freezes or stops working",
      blocks: [
        {
          kind: "p",
          text: "Even a well-built service can have a weak moment, and the cause is often at home rather than with the provider. If your IPTV is not working, go through these checks in order:",
        },
        {
          kind: "ol",
          items: [
            "Close the app, then restart the device. This is the most effective step.",
            "Unplug the router for a moment, then plug it back in.",
            "Check that your other devices reach the internet normally and run a speed test again.",
            "Switch from Wi-Fi to Ethernet, or move the device closer to the router.",
            "Update the app and check the device’s date and time.",
          ],
        },
        {
          kind: "p",
          text: "If your IPTV seems blocked, a VPN or a restricted network can be the cause: try without the VPN to see the difference.",
        },
        {
          kind: "links",
          links: [
            { to: "/faq", lead: "If nothing changes, read the", anchor: "IPTV frequently asked questions", tail: "," },
            { to: "/contact", lead: "or", anchor: "write to our support team", tail: "." },
          ],
        },
      ],
    },
  ],
  closing: {
    text: "Well chosen, the device, the app and the connection make IPTV easy to set up and pleasant to use. Ready to start? Look at our plans, read the frequently asked questions or browse the blog to learn more.",
    links: [
      { to: "/#plans", lead: "", anchor: "See IPTV plans", tail: "" },
      { to: "/faq", lead: "", anchor: "Read the FAQ", tail: "" },
      { to: "/blog", lead: "", anchor: "Browse the blog", tail: "" },
    ],
  },
};

export const GUIDE = { en, fr };

/** Word count of a guide, for editorial checks (target 900–1,200 words per language). */
export function guideWords(g: Guide) {
  const texts = [g.title, g.intro, g.closing.text, ...g.closing.links.map((l) => l.anchor)];
  for (const s of g.sections) {
    texts.push(s.title);
    for (const b of s.blocks) {
      if (b.kind === "p") texts.push(b.text);
      else if (b.kind === "ul" || b.kind === "ol") texts.push(...b.items);
      else if (b.kind === "links") texts.push(...b.links.map((l) => `${l.lead} ${l.anchor}`));
    }
  }
  return texts.join(" ").split(/\s+/).filter(Boolean).length;
}
