# 🚀 Projet Infrastructure Réseau Sécurisée
### Master 1 : Télécommunications & Systèmes Distribués - Mariama BA

Ce projet déploie une infrastructure de trois machines virtuelles automatisées pour simuler un environnement professionnel sécurisé.

## 🏗️ Architecture du Projet
* **VM1 (Passerelle)** : Gère le routage, le NAT et la sécurité via `iptables`.
* **VM2 (Serveur Web)** : Héberge l'application Node.js en zone DMZ.
* **VM3 (Serveur DB)** : Base de données MySQL isolée dans le réseau LAN.

## 🛠️ Technologies utilisées
* **Vagrant** & **VirtualBox** (Virtualisation)
* **Node.js** (Serveur Backend)
* **Nginx** (Reverse Proxy)
* **Iptables** (Firewall/Routage)

## 🚦 Installation et Lancement
1. S'assurer que Vagrant et VirtualBox sont installés.
2. Ouvrir un terminal dans ce dossier.
3. Lancer l'infrastructure :
   ```bash
   vagrant up