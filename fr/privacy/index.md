---
title: "MeetWiki Politique de confidentialité"
lang: fr
---

[English](/) · [简体中文](/zh-hans/) · [繁體中文](/zh-hant/) · [日本語](/ja/) · [한국어](/ko/) · [Español](/es/) · [Português (Brasil)](/pt-br/) · [Français](/fr/)

[MeetWiki](/fr/) · [Assistance](/fr/support/) · [Politique de confidentialité](/fr/privacy/) · [Conditions d’utilisation](/fr/terms/)

# Politique de confidentialité de MeetWiki

Date d’entrée en vigueur : 23 décembre 2026
Développeur : Leon Liu
Contact : meetwiki.app@outlook.com

MeetWiki est une app qui enregistre des réunions sur votre Mac, les transcrit et en fait des comptes rendus. Cette politique explique quels contenus MeetWiki traite et où ils vont.

## En bref

MeetWiki n’a aucun serveur. Vos enregistrements, captures, transcriptions, notes et votre base de connaissances sont stockés sur votre propre Mac. Le développeur n’y a pas accès et ne collecte aucune statistique d’utilisation.
Le **texte** de vos réunions et de vos notes n’est envoyé à un service de modèle d’IA qu’après que vous en avez configuré un vous-même et que vous avez donné votre accord. Les figures des documents que vous importez lui sont aussi envoyées tant que « Faire lire les figures au modèle » est activé.

## Contenus traités par MeetWiki sur votre Mac

| Contenu | Quand il est créé | Où il est stocké |
|---|---|---|
| Enregistrements du micro | Quand vous démarrez l’enregistrement d’une réunion | Le dossier de données de l’app sur ce Mac |
| Audio du système (ce que disent les autres participants d’une réunion en ligne) | Quand vous enregistrez une réunion en ligne (si vous enregistrez plusieurs réunions à la fois, chaque réunion enregistre l’audio de sa propre app ; une réunion réglée pour enregistrer toutes les apps exclut les apps enregistrées par les autres réunions) | Idem |
| Captures et, en option, enregistrement d’écran | Quand les captures programmées ou l’enregistrement d’écran sont activés | Idem |
| Images de la caméra (tableau blanc, projecteur) | Quand vous choisissez une caméra comme source d’image | Idem |
| Transcriptions, résultats d’identification des intervenants, texte reconnu dans les captures | Pendant et après l’enregistrement, générés sur l’appareil | Idem |
| Comptes rendus, cartes mentales, tâches, fiches de la base de connaissances | Après la génération du compte rendu | Idem |
| Audio, vidéos, images, documents et pages web que vous importez | Quand vous les importez | Idem |
| Notes que vous rédigez et notes vocales que vous dictez au micro (transcrites sur l’appareil) | Quand vous les rédigez ou les dictez | Idem (fichiers Markdown dans le dossier « Notes ») |
| Empreintes vocales (pour reconnaître la même personne lors de réunions ultérieures) | Quand vous nommez un intervenant et choisissez de le mémoriser | Idem |
| Clés API des services de modèles d’IA | Quand vous les saisissez | Le trousseau de ce Mac |

La reconnaissance vocale utilise la reconnaissance vocale intégrée à macOS. L’identification des intervenants utilise des modèles installés avec l’app ou téléchargés sur votre Mac. Les deux s’exécutent sur l’appareil ; les enregistrements ne sont jamais téléversés.

Par défaut, le dossier de données se trouve dans le conteneur de l’app ; vous pouvez le déplacer vers un autre dossier dans les Réglages. Les contenus disparaissent dès que vous supprimez le dossier de données ou désinstallez l’app.

## Contenus qui quittent votre Mac

**Envoyés au service de modèle d’IA que vous avez configuré.** Quand vous générez un compte rendu, une carte mentale, des tâches ou des fiches de la base de connaissances, ou que vous utilisez les questions, MeetWiki envoie le texte de la réunion au service de modèle configuré dans les Réglages. Cela comprend :
la transcription, le texte reconnu dans les captures et les images (qui peut inclure les noms des participants affichés dans la fenêtre d’une app de réunion), les notes prises pendant la réunion, le titre, le lieu et les participants de la réunion, les comptes rendus existants, les questions que vous tapez, et les noms des dossiers du catalogue, des tags et des fiches de la base de connaissances déjà présents dans votre bibliothèque (pour que le modèle réutilise les mêmes noms ; leur contenu n’est pas inclus).

Les notes que vous rédigez vous-même sont envoyées au même service de modèle dans ces quatre cas :

- Quand vous utilisez une réécriture par l’IA (Améliorer, Raccourcir, Développer, Traduire chinois ↔ anglais) : le texte sélectionné, ou la note entière si rien n’est sélectionné.
- Quand vous posez une question sur une note : le titre et le texte complet de la note, les résumés des réunions et documents vers lesquels elle pointe, et les noms des fiches de la base de connaissances vers lesquelles elle pointe (pour une note de réunion, aussi le résumé de cette réunion). Pour répondre, le modèle peut aussi rechercher et lire d’autres réunions et documents sur votre Mac, comme pour les questions sur une réunion.
- Quand vous organisez une note : son titre, sa date et son texte, ainsi que les tags déjà présents dans votre bibliothèque et les noms, types et alias des fiches existantes de la base de connaissances.
- Après une dictée de note vocale (« Corriger avec l’IA à la fin », activé par défaut ; vous pouvez le désactiver pendant la dictée, et rien n’est envoyé dans ce cas) : le texte reconnu lors de cette dictée, avec votre vocabulaire personnalisé et les noms des fiches de la base de connaissances, pour que le modèle corrige les erreurs de reconnaissance.

L’audio lui-même et les images de vos notes ne sont jamais envoyés.
**Les enregistrements, captures, enregistrements d’écran et photos eux-mêmes ne sont jamais envoyés.**

Il existe une exception : les figures des documents que vous importez (pages web et documents). Tant que « Faire lire les figures au modèle lors de l’organisation des documents » est activé (option activée par défaut, que vous pouvez désactiver dans Réglages > Général) et que votre modèle prend en charge les images,
MeetWiki envoie les figures de ce document (8 au maximum par document) au même service de modèle, pour qu’il décrive sous forme de texte la structure des schémas de topologie, d’architecture et des organigrammes. Les captures de réunion et les photos que vous importez ne sont pas concernées.
Pour vérifier si un modèle prend en charge les images, MeetWiki envoie une petite image de test intégrée qui ne contient aucun de vos contenus.

- Avant d’envoyer des contenus à un service pour la première fois, MeetWiki vous l’explique et vous demande votre consentement. Vous pouvez le retirer dans Réglages > À propos et confidentialité.
- Les contenus sont traités par le fournisseur que vous avez choisi, selon sa propre politique de confidentialité et ses conditions. Le développeur de MeetWiki ne les reçoit pas, ne les voit pas et ne stocke pas votre clé API.
- Si vous utilisez un modèle qui s’exécute sur votre Mac (par exemple Ollama), le texte ne quitte pas non plus votre Mac.

**Téléchargement des fichiers de modèle.** Les modèles d’identification des intervenants sont installés avec l’app. L’app ne les télécharge à nouveau depuis un site d’hébergement de modèles que si un fichier de modèle manque ou est endommagé. Il s’agit uniquement de télécharger des fichiers, aucun de vos contenus n’est téléversé ; comme pour tout site web, l’hébergeur voit votre adresse réseau.

**Ouverture des pages web importées.** Quand vous importez un fichier de page web, MeetWiki l’affiche en arrière-plan pour en lire le contenu, comme le ferait un navigateur, et la page peut charger depuis Internet les images et scripts auxquels elle fait référence. Aucune information de connexion n’est utilisée et aucune donnée de navigation n’est conservée.

**Calendrier et localisation.** Avec votre autorisation, MeetWiki lit les événements à venir du calendrier système pour lister vos réunions et renseigner le titre et les participants (en lecture seule). La localisation sert uniquement à associer un nom de lieu aux réunions en personne ; seul le nom du lieu est enregistré. Les deux sont facultatifs et aucun n’est envoyé au développeur. Le nom du lieu et les participants font partie des informations de la réunion et sont envoyés avec le texte de la réunion au service de modèle que vous avez configuré quand vous générez un compte rendu.

## Ce que MeetWiki ne fait pas

- Il ne collecte ni ne téléverse de statistiques d’utilisation ou de rapports de plantage, et ne contient ni publicité ni code de suivi tiers.
- Il ne nécessite aucun compte.
- Il n’utilise pas vos contenus pour entraîner des modèles. Ce que fait le fournisseur de modèle que vous avez choisi relève de ses propres conditions.

## Enregistrer d’autres personnes

MeetWiki vous envoie un rappel avant le début de l’enregistrement. Quand vous enregistrez plusieurs réunions à la fois (Clone de réunion : jusqu’à trois, dont une peut être une réunion en personne), le rappel réapparaît avant le début de chaque réunion supplémentaire (sauf si vous avez choisi de ne plus l’afficher). Quand plusieurs réunions sont enregistrées, celles que vous n’écoutez pas sont mises en sourdine par MeetWiki, mais restent enregistrées et transcrites, et la barre des menus et la fenêtre listent toutes les réunions en cours d’enregistrement. Si personne ne parle pendant longtemps, MeetWiki vous prévient, puis termine automatiquement l’enregistrement. Avant d’enregistrer ce que disent d’autres personnes, prévenez-les et obtenez leur consentement. Les lois sur l’enregistrement varient selon les juridictions, et il vous appartient de vous assurer que vous avez le droit d’enregistrer.

## Achats intégrés

Les achats sont traités par Apple. MeetWiki ne reçoit jamais vos informations de paiement ; il apprend seulement du système si un achat est valide.

## Enfants

MeetWiki ne s’adresse pas aux enfants de moins de 13 ans.

## Modifications de cette politique

En cas de modification importante de cette politique, celle-ci sera décrite dans les notes de version de l’app et sur cette page, et la date d’entrée en vigueur sera mise à jour.

## Contact

Questions sur cette politique : meetwiki.app@outlook.com

Pour la version iPhone et iPad, consultez la [page en anglais](/privacy/).
