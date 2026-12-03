# PrivaHost Discord

Discord (discord.com/app) dans une application Mac dédiée, aux couleurs de PrivaHost. Vous vous connectez avec votre compte Discord, comme sur le site.

Basée sur Electron 26 (Chromium 116), la dernière version compatible avec **macOS 10.13 High Sierra** et plus récent. Version Mac Intel.

## Installation

1. Onglet **Releases** → téléchargez `PrivaHost-Discord-macOS-x64.zip`.
2. Décompressez et glissez **PrivaHost Discord.app** dans Applications.
3. Premier lancement : **clic droit → Ouvrir** (l'app n'est pas signée par Apple). Si macOS refuse, ouvrez le Terminal et lancez :

```bash
xattr -cr "/Applications/PrivaHost Discord.app"
```

La session est conservée entre deux lancements. Autorisez le micro et la caméra quand macOS le demande, pour les appels.

## Limites

C'est le site Discord dans une fenêtre : le partage d'écran et certaines fonctions du client officiel peuvent manquer.