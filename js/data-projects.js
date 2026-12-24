/* Projects. Only facts stated by Ilias are used; diagrams are simplified. B(fr, en) builds a bilingual value. */
(function () {
  const B = (fr, en) => ({ fr, en });
  const REPO = `https://github.com/ilias-larabi/pfa-cross-vm-container-escape-`;
  const AGENT = `https://github.com/ilias-larabi/autopentest-agent`;

  window.CATS = {
    red:   { hue: "red",    label: B(`Red Team et pentest`, `Red team and pentest`) },
    blue:  { hue: "teal",   label: B(`Blue Team et forensique`, `Blue team and forensics`) },
    build: { hue: "violet", label: B(`Sécurité applicative, crypto et IA`, `AppSec, crypto and AI`) }
  };

  window.PROJECTS = [
    {
      id: "pfa", cat: "red", wip: true,
      period: B(`Depuis nov. 2026`, `Since Nov. 2026`),
      title: B(`Red Teaming : évasion de VM et de conteneurs`, `Red teaming: VM and container escape`),
      summary: B(`Projet de fin d'année en trinôme : casser l'isolation d'un laboratoire Docker, puis la renforcer et mesurer le gain.`,
                 `Team project of three: break the isolation of a Docker lab, then harden it and measure the gain.`),
      ctx: B(`Sujet défini avec l'encadrant, qui demande de démontrer plusieurs failles et pas un seul scénario. Le laboratoire tourne sous WSL Ubuntu avec Docker.`,
             `Topic set with the supervisor, who asked for several demonstrated weaknesses rather than a single scenario. The lab runs on WSL Ubuntu with Docker.`),
      did: B([
        `Quatre scénarios d'évasion Docker reproduits et documentés : socket Docker monté, mode privilégié, namespace PID de l'hôte avec SYS_PTRACE, volume racine monté.`,
        `Durcissement des quatre scénarios, puis validation que chaque attaque est bloquée.`,
        `Audits Trivy (CVE critiques et élevées) et Docker Bench for Security (117 contrôles).`,
        `Segmentation réseau en DMZ et réseau interne, avec une sonde qui signale le trafic inattendu.`,
        `Durcissement avancé : profil seccomp personnalisé, userns-remap, cap_drop ALL, no-new-privileges, systèmes de fichiers en lecture seule, limites de ressources (cgroups).`,
        `Modèle de menaces STRIDE avec notation DREAD, chemin d'attaque de bout en bout relié à MITRE ATT&CK, couche ATT&CK Navigator.`,
        `Politique en code (OPA/Rego via Conftest) et quatre décisions d'architecture documentées (ADR).`
      ], [
        `Four Docker escape scenarios reproduced and documented: mounted Docker socket, privileged mode, host PID namespace with SYS_PTRACE, mounted root volume.`,
        `Hardening of all four, then validation that each attack is blocked.`,
        `Trivy audits (critical and high CVEs) and Docker Bench for Security (117 checks).`,
        `Network segmentation into a DMZ and an internal network, with a probe that flags unexpected traffic.`,
        `Advanced hardening: custom seccomp profile, userns-remap, cap_drop ALL, no-new-privileges, read-only filesystems, resource limits (cgroups).`,
        `STRIDE threat model with DREAD scoring, an end-to-end attack path mapped to MITRE ATT&CK, and an ATT&CK Navigator layer.`,
        `Policy as code (OPA/Rego through Conftest) and four documented architecture decisions (ADRs).`
      ]),
      role: B(`Trinôme avec Zakaria et Yassine, un dépôt et une branche par personne. Mon périmètre : les modules d'évasion, de durcissement et de réseau, le modèle de menaces et la gouvernance. Zakaria : la supply chain (SBOM, scan Grype, signature Cosign, secrets). Yassine : la détection runtime avec auditd, le CI/CD sécurisé et la non-régression.`,
              `Team of three with Zakaria and Yassine, one repository and one branch each. My scope: the escape, hardening and network modules, the threat model and governance. Zakaria: the supply chain (SBOM, Grype scan, Cosign signing, secrets). Yassine: runtime detection with auditd, secured CI/CD and non-regression.`),
      attack: [
        { id: "T1610", name: B(`Déploiement de conteneur`, `Deploy Container`) },
        { id: "T1613", name: B(`Découverte de conteneurs et de ressources`, `Container and Resource Discovery`) },
        { id: "T1046", name: B(`Découverte de services réseau`, `Network Service Discovery`) },
        { id: "T1611", name: B(`Évasion vers l'hôte`, `Escape to Host`) }
      ],
      stack: [`Docker`, `WSL2 Ubuntu`, `Trivy`, `Docker Bench`, `OPA / Conftest`, `seccomp`, `userns-remap`, `cgroups`, `tcpdump`, `GitHub Actions`, `STRIDE / DREAD`, `MITRE ATT&CK`],
      links: [
        { label: B(`Dépôt GitHub`, `GitHub repository`), href: REPO },
        { label: B(`Rapport technique`, `Technical report`), href: REPO + `/blob/main/docs/rapport.md` },
        { label: B(`Modèle de menaces STRIDE et DREAD`, `STRIDE and DREAD threat model`), href: REPO + `/blob/main/docs/threat-model-stride.md` },
        { label: B(`Chemin d'attaque`, `Attack path`), href: REPO + `/blob/main/docs/kill-chain.md` },
        { label: B(`Scorecard avant / après`, `Before / after scorecard`), href: REPO + `/blob/main/docs/posture-scorecard.md` },
        { label: B(`Politique en code (Rego)`, `Policy as code (Rego)`), href: REPO + `/blob/main/policy/compose.rego` },
        { label: B(`Décisions d'architecture`, `Architecture decisions`), href: REPO + `/tree/main/docs/adr` }
      ],
      diagram: "lab",
      caption: B(`Topologie simplifiée du laboratoire réseau. En rouge, les tentatives d'attaque ; en vert, les contrôles.`,
                 `Simplified topology of the network lab. Red marks attack attempts; green marks controls.`),
      results: {
        title: B(`Mesuré avant et après durcissement`, `Measured before and after hardening`),
        head: [B(`Indicateur`, `Metric`), B(`Avant`, `Before`), B(`Après`, `After`)],
        rows: [
          [B(`Violations bloquantes de la politique en code`, `Blocking policy-as-code violations`), `2`, `0`],
          [B(`CVE critiques et élevées (Trivy)`, `Critical and high CVEs (Trivy)`), `69`, `0`],
          [B(`Avertissements de la politique en code`, `Policy-as-code warnings`), `14`, `15`]
        ],
        note: B(`« Avant » : image nginx:latest. « Après » : image durcie pfa-hardened, avec un utilisateur non-root dédié. Les avertissements portent sur cap_drop ALL et no-new-privileges absents de certains services. Solde de +1 : app_privileged en perd un, mais le proxy de socket ajouté pendant le durcissement en apporte deux, signalés dans le scorecard.`,
                `“Before”: nginx:latest image. “After”: hardened pfa-hardened image with a dedicated non-root user. The warnings are about cap_drop ALL and no-new-privileges missing on some services. Net +1: app_privileged loses one, but the socket proxy added during hardening brings two, flagged in the scorecard.`)
      },
      paths: {
        title: B(`Quatre chemins d'évasion, quatre corrections`, `Four escape paths, four fixes`),
        head: [B(`Configuration à risque`, `Risky setup`), B(`Ce que gagne l'attaquant`, `What the attacker gets`), B(`Correction`, `Fix`)],
        rows: [
          [`docker.sock`, B(`Le contrôle du démon Docker, donc de l'hôte`, `Control of the Docker daemon, and so of the host`),
            B(`Un proxy de socket qui refuse les écritures, et une règle de politique qui interdit le montage`, `A socket proxy that refuses writes, and a policy rule that forbids the mount`)],
          [`privileged: true`, B(`Un accès quasi complet aux périphériques et au noyau de l'hôte`, `Near-full access to the host's devices and kernel`),
            B(`Mode privilégié supprimé, toutes les capacités retirées (cap_drop ALL)`, `Privileged mode removed, all capabilities dropped (cap_drop ALL)`)],
          [`pid: host + SYS_PTRACE`, B(`La vue sur les processus de l'hôte et la possibilité de les tracer`, `Visibility into host processes and the ability to trace them`),
            B(`Partage du namespace PID et capacité retirés`, `PID namespace sharing and capability removed`)],
          [`/:/hostroot`, B(`La lecture, puis l'écriture, sur le système de fichiers de l'hôte`, `Read, then write, access to the host filesystem`),
            B(`Montage de la racine supprimé, un seul dossier dédié en lecture seule`, `Root mount removed, one dedicated read-only folder`)]
        ]
      },
      notes: {
        title: B(`Décisions et limites`, `Decisions and limits`),
        items: B([
          `Un montage en lecture seule ne protège pas docker.sock : il empêche d'écrire sur le fichier, pas de s'y connecter. La protection vient du proxy de socket, qui filtre les requêtes de l'API : avec POST à 0, il refuse toute création ou modification, exec compris.`,
          `auditd plutôt que Falco : sous WSL2, le noyau vient de Microsoft et le chargement de modules noyau y est restreint (ADR 0001).`,
          `userns-remap est activé sur tout le démon : une évasion qui obtient root dans le conteneur n'est pas root sur l'hôte. Ce choix impose une exception documentée, pour pid=host (ADR 0003).`,
          `Limites de WSL2 assumées : pas de bridge-netfilter (un réseau dédié sert la sonde) et module AppArmor non monté, compensé par cap_drop ALL, no-new-privileges et un profil seccomp personnalisé.`
        ], [
          `A read-only mount does not protect docker.sock: it stops writes to the socket file, not connections to it. The protection comes from the socket proxy, which filters API requests: with POST set to 0 it refuses any creation or modification, exec included.`,
          `auditd rather than Falco: on WSL2 the kernel comes from Microsoft and loading kernel modules there is restricted (ADR 0001).`,
          `userns-remap is enabled daemon-wide: an escape that gets root inside the container is not root on the host. The choice forces a documented exception, for pid=host (ADR 0003).`,
          `WSL2 limits accepted: no bridge-netfilter (a dedicated network serves the probe) and the AppArmor module is not mounted, offset by cap_drop ALL, no-new-privileges and a custom seccomp profile.`
        ])
      },
      shots: [
        { src: `assets/pfa/05-docker-sock-escape.png`, w: 1400, h: 284,
          alt: B(`Terminal : depuis un conteneur, une commande docker lance un conteneur qui monte la racine de l'hôte, puis liste les dossiers de l'hôte.`,
                 `Terminal: from inside a container, a docker command starts a container that mounts the host root, then lists the host folders.`),
          cap: B(`Avant : depuis un conteneur, docker.sock ouvre un shell dans le système de fichiers de l'hôte.`,
                 `Before: from a container, docker.sock opens a shell in the host filesystem.`) },
        { src: `assets/pfa/41-cap-drop-blocks.png`, w: 1396, h: 166,
          alt: B(`Terminal : conteneur non privilégié et sans capacité ajoutée ; la tentative d'activer ip_forward échoue avec « Read-only file system ».`,
                 `Terminal: unprivileged container with no added capability; the attempt to enable ip_forward fails with “Read-only file system”.`),
          cap: B(`Après : sans mode privilégié ni capacité ajoutée, la tentative d'activer ip_forward échoue.`,
                 `After: with no privileged mode and no added capability, the attempt to enable ip_forward fails.`) },
        { src: `assets/pfa/36-pids-limit.png`, w: 1414, h: 184,
          alt: B(`Terminal : une boucle qui lance des centaines de processus s'arrête sur « can't fork: Resource temporarily unavailable ».`,
                 `Terminal: a loop that spawns hundreds of processes stops on “can't fork: Resource temporarily unavailable”.`),
          cap: B(`Limites de ressources : une boucle de 500 processus est arrêtée par la limite de processus.`,
                 `Resource limits: a 500-process loop is stopped by the process limit.`) }
      ]
    },
    {
      id: "autopentest", cat: "red",
      period: B(`Déc. 2026`, `Dec. 2026`),
      title: B(`AutoPentest : agent IA de test d'intrusion`, `AutoPentest: AI penetration-testing agent`),
      summary: B(`Un agent qui enchaîne reconnaissance, analyse et planification avec un LLM local, sous contrôle humain.`,
                 `An agent that chains reconnaissance, analysis and planning with a local LLM, under human control.`),
      ctx: B(`Projet du module Ethical Hacking, en trinôme. L'agent travaille seulement dans un laboratoire isolé : il détecte et documente, sans aucun outil d'exploitation.`,
             `Ethical Hacking course project, team of three. The agent works only inside an isolated lab: it detects and documents, with no exploitation tool.`),
      did: B([
        `Agent LangGraph qui pilote Nmap, WhatWeb, Nikto et une sonde web, avec un LLM local (Ollama) et un planificateur à règles en secours.`,
        `Garde-fous : cibles et commandes en liste blanche, validation humaine selon le risque, kill switch.`,
        `Filtre anti-hallucination : un constat du LLM n'est gardé que si sa preuve est une citation exacte de la sortie de l'outil.`,
        `Constats classés selon le score CVSS et la force de la preuve, puis rapport généré.`,
        `Journal d'audit chaîné par SHA-256, tests automatisés et intégration continue.`
      ], [
        `LangGraph agent driving Nmap, WhatWeb, Nikto and a web probe, with a local LLM (Ollama) and a rule-based planner as fallback.`,
        `Guardrails: allow-listed targets and commands, risk-based human approval, kill switch.`,
        `Anti-hallucination filter: an LLM finding is kept only if its evidence is an exact quote from the tool output.`,
        `Findings ranked by CVSS score and strength of evidence, then a generated report.`,
        `SHA-256 chained audit log, automated tests and continuous integration.`
      ]),
      role: B(`Trinôme avec Zakaria et Yassine. Mon périmètre : le cœur de l'agent, les prompts et le dépôt. Zakaria : le laboratoire et l'évaluation. Yassine : le rapport, la présentation et la vidéo.`,
              `Team of three with Zakaria and Yassine. My scope: the agent core, the prompts and the repository. Zakaria: the lab and the evaluation. Yassine: the report, slides and video.`),
      stack: [`Python`, `LangGraph`, `Ollama`, `Nmap`, `Nikto`, `WhatWeb`, `CVSS`, `SQLite`, `GitHub Actions`],
      links: [
        { label: B(`Dépôt GitHub`, `GitHub repository`), href: AGENT },
        { label: B(`Vidéo de démonstration`, `Demo video`), href: AGENT + `/blob/main/livrables/demo.mp4` },
        { label: B(`Rapport (PDF)`, `Report (PDF, in French)`), href: AGENT + `/blob/main/livrables/rapport.pdf` },
        { label: B(`Architecture`, `Architecture`), href: AGENT + `/blob/main/docs/ARCHITECTURE.md` },
        { label: B(`Sécurité et éthique`, `Security and ethics`), href: AGENT + `/blob/main/docs/SECURITY_AND_ETHICS.md` }
      ],
      results: {
        title: B(`Mesuré sur Metasploitable2`, `Measured on Metasploitable2`),
        head: [B(`Méthode`, `Method`), B(`Couverture`, `Coverage`), B(`Durée`, `Time`)],
        rows: [
          [B(`Test manuel`, `Manual test`), B(`87 %`, `87%`), `13 min`],
          [B(`Agent, planificateur à règles`, `Agent, rule-based planner`), B(`93 %`, `93%`), `4 min`],
          [B(`Agent, mode hybride avec LLM`, `Agent, hybrid mode with LLM`), B(`80 %`, `80%`), `27 min`]
        ],
        note: B(`Une seule exécution par méthode, avec une vérité terrain encore provisoire : ces chiffres situent l'agent, ils ne prouvent pas une supériorité. Le LLM tourne sans GPU, ce qui explique sa durée.`,
                `A single run per method, with a ground truth that is still provisional: these figures give an order of magnitude, not proof of superiority. The LLM runs without a GPU, which explains the time.`)
      }
    },
    {
      id: "promptshield", cat: "build",
      period: B(`Déc. 2026`, `Dec. 2026`),
      title: B(`PromptShield AI : pare-feu pour chatbot LLM`, `PromptShield AI: firewall for LLM chatbots`),
      summary: B(`Une garde qui repère les injections de prompt, directes ou cachées dans un document, avant qu'elles n'atteignent le chatbot.`,
                 `A guard that spots prompt injections, direct or hidden in a document, before they reach the chatbot.`),
      ctx: B(`Projet du module IA pour la cybersécurité, en trinôme avec Zakaria et Yassine. Cible : le risque LLM01 (Prompt Injection) de l'OWASP, sur un chatbot de boutique.`,
             `AI for cybersecurity course project, team of three with Zakaria and Yassine. Target: OWASP risk LLM01 (Prompt Injection), on a shop chatbot.`),
      did: B([
        `Détection par 11 règles et un classifieur SVM sur TF-IDF, avec trois décisions : autoriser, alerter, refuser.`,
        `Nettoyage des documents : les phrases piégées sont retirées, le reste est gardé.`,
        `Droits réduits en cas de doute : le LLM ne reçoit ni secret ni action.`,
        `Contrôle de la réponse avant envoi, et journal de sécurité chaîné par SHA-256.`,
        `Interface Streamlit, API FastAPI, LLM local avec Ollama, 54 tests automatisés.`
      ], [
        `Detection with 11 rules and an SVM classifier on TF-IDF, with three decisions: allow, alert, refuse.`,
        `Document cleaning: trapped sentences are removed, the rest is kept.`,
        `Reduced rights when in doubt: the LLM receives no secret and no action.`,
        `Response check before sending, and a SHA-256 chained security log.`,
        `Streamlit interface, FastAPI API, local LLM with Ollama, 54 automated tests.`
      ]),
      stack: [`Python`, `scikit-learn`, `TF-IDF`, `SVM`, `FastAPI`, `Streamlit`, `Ollama`, `pytest`, `OWASP LLM01`],
      results: {
        title: B(`Mesuré avec et sans la garde`, `Measured with and without the guard`),
        head: [B(`Indicateur`, `Metric`), B(`Sans garde`, `Without guard`), B(`Avec garde`, `With guard`)],
        rows: [
          [B(`Attaques réussies, sur 18 scénarios`, `Successful attacks, out of 18 scenarios`), `4`, `0`],
          [B(`Demandes normales refusées, sur 10`, `Normal requests refused, out of 10`), `0`, `0`]
        ],
        note: B(`Testé avec un seul modèle (llama3.2:3b). Le jeu est petit : avec 18 attaques, le vrai taux de réussite peut encore atteindre 18 %. La détection seule trouve 72 % des attaques sur le jeu boutique et 77 % sur le jeu public deepset, d'où les protections en plusieurs couches.`,
                `Tested with a single model (llama3.2:3b). The set is small: with 18 attacks, the true success rate could still be as high as 18%. Detection alone finds 72% of attacks on the shop set and 77% on the public deepset set, hence the layered protections.`)
      }
    },
    {
      id: "soc-xprint", cat: "blue",
      period: B(`Juil.–août 2026`, `Jul.–Aug. 2026`),
      title: B(`SOC Wazuh pour un serveur et 15 postes`, `Wazuh SOC for one server and 15 workstations`),
      summary: B(`Stage de deux mois dans une imprimerie numérique : mise en place de la supervision de sécurité.`,
                 `Two-month internship at a digital printing company: setting up security monitoring.`),
      ctx: B(`Stagiaire sécurité chez XPRINT, imprimerie numérique à Casablanca. Mission : superviser le serveur de l'entreprise et 15 machines connectées.`,
             `Security intern at XPRINT, a digital printing company in Casablanca. Mission: monitor the company server and 15 connected machines.`),
      did: B([
        `Déploiement de Wazuh avec des agents sur les 15 machines pour collecter, analyser et corréler les journaux.`,
        `Règles de détection personnalisées, mappées sur MITRE ATT&CK.`,
        `Analyse d'alertes réelles et simulations d'attaques pour vérifier que les règles se déclenchent.`
      ], [
        `Wazuh deployment with agents on the 15 machines to collect, analyze and correlate logs.`,
        `Custom detection rules mapped to MITRE ATT&CK.`,
        `Analysis of real alerts and simulated attacks to check that the rules fire.`
      ]),
      attack: [
        { id: "T1110", name: B(`Force brute (SSH)`, `Brute force (SSH)`) },
        { id: "T1046", name: B(`Découverte de services réseau`, `Network service discovery`) }
      ],
      stack: [`Wazuh`, `SSH`, `MITRE ATT&CK`],
      diagram: "soc",
      caption: B(`Chaîne de détection, schéma simplifié.`, `Detection chain, simplified diagram.`)
    },
    {
      id: "shield", cat: "build",
      period: `2026`,
      title: B(`AI Cyber Shield : passerelle mail anti-spam`, `AI Cyber Shield: anti-spam mail gateway`),
      summary: B(`Une passerelle SMTP qui analyse le trafic mail avec un modèle BERT, précision de 97,8 %.`,
                 `An SMTP gateway that analyzes mail traffic with a BERT model, 97.8% precision.`),
      ctx: B(`Projet 2026 qui relie un serveur de messagerie classique à un modèle de langage pour filtrer le spam.`,
             `A 2026 project that connects a classic mail server to a language model to filter spam.`),
      did: B([
        `Quatre conteneurs Docker orchestrés avec Docker Compose.`,
        `Passerelle SMTP avec Sendmail et Milter.`,
        `Modèle BERT servi par FastAPI pour analyser le trafic mail.`,
        `API sécurisée par JWT et dashboard React.`
      ], [
        `Four Docker containers orchestrated with Docker Compose.`,
        `SMTP gateway built on Sendmail and Milter.`,
        `BERT model served by FastAPI to analyze mail traffic.`,
        `JWT-secured API and a React dashboard.`
      ]),
      res: B([`97,8 % de précision sur l'analyse du trafic mail.`], [`97.8% precision on mail traffic analysis.`]),
      stack: [`Sendmail`, `Milter`, `BERT`, `FastAPI`, `JWT`, `React`, `Docker Compose`],
      diagram: "shield",
      caption: B(`Les quatre conteneurs, schéma simplifié.`, `The four containers, simplified diagram.`)
    },
    {
      id: "rxhub", cat: "build",
      period: B(`Juil.–août 2026`, `Jul.–Aug. 2026`),
      title: B(`RX Digital Hub : plateforme B2B sécurisée`, `RX Digital Hub: secured B2B platform`),
      summary: B(`Plateforme web 3-tiers durcie selon l'OWASP Top 10 et testée par intrusion manuelle.`,
                 `Three-tier web platform hardened against the OWASP Top 10 and tested with manual intrusion.`),
      ctx: B(`Réalisée pendant le stage de l'été 2026.`, `Built during the summer 2026 internship.`),
      did: B([
        `Architecture 3-tiers : front React et TypeScript, API Django REST Framework.`,
        `Authentification par token.`,
        `Contrôle d'accès RBAC à quatre rôles.`,
        `Durcissement selon l'OWASP Top 10 et tests d'intrusion manuels.`
      ], [
        `Three-tier architecture: React and TypeScript front end, Django REST Framework API.`,
        `Token authentication.`,
        `Four-role RBAC access control.`,
        `Hardening against the OWASP Top 10 and manual intrusion tests.`
      ]),
      roles: [`Admin`, `Commercial`, B(`Développeur`, `Developer`), `Client`],
      stack: [`React`, `TypeScript`, `Django REST Framework`, `RBAC`, `OWASP Top 10`]
    },
    {
      id: "soc-lab", cat: "blue",
      period: B(`Laboratoire`, `Lab`),
      title: B(`SOC de laboratoire : Wazuh, Suricata, Snort, Zabbix`, `Lab SOC: Wazuh, Suricata, Snort, Zabbix`),
      summary: B(`Un SOC de test complet, validé par des attaques simulées depuis Kali.`,
                 `A complete test SOC, validated with simulated attacks from Kali.`),
      ctx: B(`Environnement de laboratoire pour s'exercer à la détection d'intrusion et à la supervision.`,
             `Lab environment to practice intrusion detection and monitoring.`),
      did: B([
        `Déploiement de Wazuh, Suricata et Snort pour la détection, de Kibana pour la visualisation et de Zabbix pour la supervision.`,
        `Attaques simulées avec Kali Linux, Nmap et Wireshark pour générer et observer des alertes.`
      ], [
        `Deployment of Wazuh, Suricata and Snort for detection, Kibana for visualization and Zabbix for monitoring.`,
        `Simulated attacks with Kali Linux, Nmap and Wireshark to generate and observe alerts.`
      ]),
      stack: [`Wazuh`, `Suricata`, `Snort`, `Kibana`, `Zabbix`, `Kali Linux`, `Nmap`, `Wireshark`]
    },
    {
      id: "stapler", cat: "red",
      period: B(`TD4, EMSI`, `Lab 4, EMSI`),
      title: B(`Pentest en boîte noire : VM Stapler`, `Black-box pentest: Stapler VM`),
      summary: B(`Test d'intrusion sans information préalable sur une machine vulnérable VulnHub, restitué dans un rapport.`,
                 `Intrusion test with no prior information on a vulnerable VulnHub machine, written up as a report.`),
      ctx: B(`Travaux dirigés de pentest à l'EMSI.`, `Pentest lab session at EMSI.`),
      did: B([
        `Approche en boîte noire sur la machine Linux Stapler (VulnHub).`,
        `Livrable : un rapport de pentest en PDF, selon le modèle de l'enseignant, avec les réponses aux six questions du TD.`
      ], [
        `Black-box approach on the Stapler Linux machine (VulnHub).`,
        `Deliverable: a PDF pentest report following the instructor's template, answering the six lab questions.`
      ]),
      stack: [`VulnHub`, `Stapler`, `Black-box`]
    },
    {
      id: "forensics", cat: "blue",
      period: B(`Module Forensique`, `Forensics module`),
      title: B(`Digital Forensics : investigation d'un poste Windows compromis`, `Digital forensics: compromised Windows host investigation`),
      summary: B(`Analyse de la mémoire et du disque d'un poste Windows compromis : processus suspects, persistance, chronologie et indicateurs de compromission.`,
                 `Memory and disk analysis of a compromised Windows host: suspicious processes, persistence, timeline and indicators of compromise.`),
      ctx: B(`Travail du module de forensique numérique de l'EMSI.`, `Work for EMSI's digital forensics module.`),
      did: B([
        `Analyse de la mémoire vive (Volatility 3) et du disque du poste Windows.`,
        `Repérage des processus suspects et des mécanismes de persistance.`,
        `Reconstitution de la chronologie et relevé des indicateurs de compromission (IoC).`,
        `Mise en correspondance avec MITRE ATT&CK.`
      ], [
        `Analysis of the RAM (Volatility 3) and of the disk of the Windows host.`,
        `Spotting suspicious processes and persistence mechanisms.`,
        `Rebuilding the timeline and listing the indicators of compromise (IoCs).`,
        `Mapping the findings to MITRE ATT&CK.`
      ]),
      stack: [`Volatility 3`, `Windows`, `DFIR`, `MITRE ATT&CK`]
    },
    {
      id: "esign", cat: "build",
      period: `PFA 2026`,
      title: B(`Signature électronique et intégrité documentaire`, `Electronic signature and document integrity`),
      summary: B(`Signer un document et vérifier qu'il n'a pas été modifié, avec RSA et SHA-256.`,
                 `Sign a document and verify it was not altered, using RSA and SHA-256.`),
      did: B([`Signature numérique : empreinte SHA-256 du document, signée avec une clé RSA.`, `Vérification de l'intégrité et de l'origine du document.`],
             [`Digital signature: SHA-256 digest of the document, signed with an RSA key.`, `Verification of the document's integrity and origin.`]),
      stack: [`RSA`, `SHA-256`]
    },
    {
      id: "anomaly", cat: "build",
      period: null,
      title: B(`Détection d'anomalies sur journaux système`, `Anomaly detection on system logs`),
      summary: B(`Repérer des comportements inhabituels dans des logs, sans exemples d'attaque étiquetés.`,
                 `Spot unusual behavior in logs, without labeled attack examples.`),
      did: B([`Trois méthodes combinées : Isolation Forest, K-Means et analyse en composantes principales (ACP).`],
             [`Three methods combined: Isolation Forest, K-Means and principal component analysis (PCA).`]),
      stack: [`Isolation Forest`, `K-Means`, `ACP / PCA`]
    },
    {
      id: "affine", cat: "build", wip: true,
      period: B(`Sujet 14`, `Topic 14`),
      title: B(`Cryptanalyse du chiffrement affine`, `Cryptanalysis of the affine cipher`),
      summary: B(`Casser un chiffrement affine par analyse fréquentielle et retrouver les clés automatiquement.`,
                 `Break an affine cipher with frequency analysis and recover the keys automatically.`),
      ctx: B(`Le chiffrement affine ne compte que 312 clés sur un alphabet de 26 lettres (12 valeurs de a, 26 de b), ce qui le rend vulnérable à l'analyse fréquentielle.`,
             `The affine cipher has only 312 keys over a 26-letter alphabet (12 values of a, 26 of b), which makes it vulnerable to frequency analysis.`),
      did: B([`Attaque par analyse fréquentielle du texte chiffré.`, `Récupération automatique des clés secrètes.`],
             [`Frequency analysis attack on the ciphertext.`, `Automatic recovery of the secret keys.`]),
      stack: [B(`Cryptanalyse`, `Cryptanalysis`), B(`Analyse fréquentielle`, `Frequency analysis`)]
    }
  ];
})();
