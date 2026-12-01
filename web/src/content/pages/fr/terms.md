---
key: terms
lang: fr
title: Conditions d’utilisation
description: "Conditions d’utilisation de MoneroP2P : swaps sans garde, échange instantané avec la garantie MoneroP2P, P2P Fiat, frais et responsabilités."
updated: 2026-12-01
---

**En bref :** MoneroP2P propose trois services : des atomic swaps sans garde, un échange instantané avec des plateformes partenaires via Trocador et le marché P2P Fiat. Les échanges instantanés bénéficient de la **Garantie MoneroP2P** : si vous ne recevez pas ce que vous avez acheté et que la plateforme ne vous rembourse pas, nous vous rendons ce que vous avez envoyé. Vous êtes responsable de vos clés, de vos adresses et du respect des lois de votre pays. En cas de divergence, la version anglaise prévaut.

## Le service

- **Atomic swaps (USDT ↔ XMR).** Interface web et logiciel open source pour échanger avec des contreparties indépendantes (makers). Nous ne sommes pas partie à l’échange, nous ne détenons pas de fonds et ne pouvons pas annuler de transactions.
- **Échange instantané (crypto ↔ XMR).** Nous demandons des cotations à des plateformes partenaires via Trocador et créons l’échange pour vous. La plateforme choisie reçoit votre dépôt et envoie les cryptos ; pendant quelques minutes, c’est elle qui détient les fonds, pas MoneroP2P.
- **P2P Fiat (fiat.monerop2p.app).** Marché entre particuliers pour acheter et vendre du XMR en monnaie locale. Chaque ordre utilise un séquestre multisig Monero 2 sur 3 avec un arbitre opéré par MoneroP2P. Le paiement en monnaie se fait hors de la plateforme. Il n’y a pas de plafond par ordre : chaque annonce fixe son minimum et son maximum. L’annonce officielle de MoneroP2P sur ce marché utilise l’échange instantané.

## État des tests

Les atomic swaps fonctionnent avec de l’argent réel sur Arbitrum One (USDT) et Monero, avec un maximum de 100 USDT par swap imposé par le contrat. Un mode d’entraînement sur des réseaux de test (testnet) existe aussi ; les jetons de test n’ont aucune valeur. Le contrat a été vérifié avec des outils automatiques (Halmos, Aderyn, Slither) mais n’a pas eu d’audit externe.

<a id="guarantee"></a>

## Garantie MoneroP2P

**Ce qu’elle couvre.** Les échanges instantanés créés sur l’échange de monerop2p.app et via l’annonce officielle de MoneroP2P dans P2P Fiat.

**Quand elle s’applique.** Si vous avez envoyé le dépôt comme indiqué par l’échange, que vous n’avez pas reçu ce que vous avez acheté et que la plateforme ne vous a pas remboursé, MoneroP2P vous rend ce que vous avez envoyé. Il n’y a pas de montant maximum. Nous payons dans la même crypto ou son équivalent dans une autre crypto convenue avec vous, à une adresse vous appartenant.

**Comment réclamer.**

1. Écrivez-nous dans les **30 jours** suivant la création de l’échange, via le [support Telegram](https://t.me/MoneroP2PFiatBot?start=support) (commande /support).
2. Indiquez l’**ID de l’échange** et, si vous l’avez, le hash de votre dépôt.
3. Nous traitons d’abord le cas avec la plateforme et Trocador. Si la plateforme ne livre ni ne rembourse, nous vous payons.

**Ce qu’elle ne couvre pas.**

- Une adresse de destination ou de remboursement erronée saisie par vous.
- Des dépôts dans une autre crypto ou un autre réseau, envoyés après l’expiration ou d’un montant différent, lorsque la plateforme ne peut pas les rendre pour cette raison.
- Des fonds retenus tant que la plateforme mène sa propre vérification (par exemple de conformité). Nous attendons la fin ; si elle ne livre ni ne rembourse ensuite, la garantie s’applique.
- Des fonds d’origine illicite, des personnes ou adresses sanctionnées, ou des tentatives d’abus.
- Les atomic swaps et les ordres P2P entre utilisateurs, protégés par leur contrat ou leur séquestre et leur appel, et non par cette garantie.

## Données des échanges instantanés

Les plateformes listées sur Trocador exigent qu’à la création d’un échange nous conservions votre adresse IP, votre langue et les données de votre navigateur, liées à l’ID de l’échange. Les détails figurent dans la [politique de confidentialité](/fr/privacy/).

## Vos responsabilités

- Conserver votre fichier de récupération et son mot de passe.
- Vérifier les adresses que vous saisissez.
- Agir dans les délais du contrat, de l’échange ou de l’ordre.
- Respecter les lois de votre pays, y compris fiscales et de contrôle des changes.
- Ne pas utiliser le service pour des activités illicites.

## Frais

- **Atomic swaps :** le contrat prélève des frais en pourcentage sur chaque swap terminé, plafonnés à 1 % dans le code.
- **Échange instantané :** la cotation inclut déjà les frais de la plateforme et une marge de 1 % pour MoneroP2P. Le montant affiché est celui que vous recevez (approximatif en taux flottant).
- Les réseaux prélèvent aussi leurs propres frais.

## Aucune autre garantie

Hormis la Garantie MoneroP2P décrite ci-dessus, le logiciel est fourni « tel quel », sans garantie d’aucune sorte. Il peut contenir des erreurs. Les prix sont fixés par les makers, les annonceurs ou les plateformes et peuvent changer.

## Limitation de responsabilité

Hormis la Garantie MoneroP2P, et dans la mesure permise par la loi, nous ne sommes pas responsables des pertes liées à l’utilisation du logiciel, aux erreurs de l’utilisateur, aux délais manqués, au gel de fonds par l’émetteur de l’USDT, aux pannes de réseaux ou de nœuds, ni aux actes de makers, d’annonceurs ou d’autres tiers.

## Restrictions régionales

Nous pouvons bloquer l’accès depuis certains pays pour des raisons légales.

## Modifications

Nous pouvons mettre à jour ces conditions. La date de « Dernière mise à jour » indique la version en vigueur. Une modification ne réduit jamais la garantie d’un échange créé avant elle.

## Contact

[Support Telegram](https://t.me/MoneroP2PFiatBot?start=support) ou la [page de contact](/fr/contact/).
