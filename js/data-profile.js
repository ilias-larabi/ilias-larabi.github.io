/* Skills, credentials and journey. B(fr, en) builds a bilingual value; plain strings are shown as is. */
(function () {
  const B = (fr, en) => ({ fr, en });

  window.SKILLS = [
    { hue: "teal", name: B(`Détection et supervision`, `Detection and monitoring`),
      items: [`Wazuh`, `Suricata`, `Snort`, `Kibana`, `Zabbix`, B(`Règles de détection`, `Detection rules`), `MITRE ATT&CK`, B(`Analyse de logs`, `Log analysis`)] },
    { hue: "red", name: B(`Sécurité offensive`, `Offensive security`),
      items: [`Kali Linux`, `Nmap`, `Nikto`, `Wireshark`, B(`Pentest en boîte noire`, `Black-box pentesting`), B(`Évasion de VM et de conteneurs`, `VM and container escape`), B(`Durcissement`, `Hardening`)] },
    { hue: "violet", name: B(`Sécurité applicative`, `Application security`),
      items: [`OWASP Top 10`, `RBAC`, `JWT`, B(`Tests d'intrusion manuels`, `Manual intrusion testing`), `Django REST Framework`, `FastAPI`, `React`, `TypeScript`] },
    { hue: "amber", name: B(`Conteneurs et cloud`, `Containers and cloud`),
      items: [`Docker`, `Docker Compose`, `namespaces`, `cgroups`, `seccomp`, `userns-remap`, `Trivy`, `OPA / Conftest`, `GitHub Actions`, `AWS`, `Oracle Cloud Infrastructure`, B(`Sécurité cloud`, `Cloud security`)] },
    { hue: "accent", name: B(`Cryptographie et IA`, `Cryptography and AI`),
      items: [`RSA`, `SHA-256`, B(`Signature numérique`, `Digital signature`), B(`Cryptanalyse`, `Cryptanalysis`), `BERT`, `Isolation Forest`, `K-Means`, `ACP / PCA`] },
    { hue: "red", name: B(`Sécurité de l'IA et agents`, `AI security and agents`),
      items: [B(`Injection de prompt (OWASP LLM01)`, `Prompt injection (OWASP LLM01)`), `LangGraph`, `Ollama`, `scikit-learn`, B(`Garde-fous d'agents`, `Agent guardrails`)] },
    { hue: "teal", name: B(`Forensique, audit et risques`, `Forensics, audit and risk`),
      items: [B(`Forensique numérique (Windows, Volatility 3)`, `Digital forensics (Windows, Volatility 3)`), B(`Audit en cybersécurité`, `Cybersecurity audit`), B(`Gestion des risques`, `Risk management`)] }
  ];

  window.PROOFS = [
    { date: B(`21 oct. 2026`, `Oct 21, 2026`), title: `Google Cybersecurity Professional Certificate`,
      meta: B(`Google, via Coursera. Parcours de 9 cours.`, `Google, via Coursera. 9-course program.`),
      href: `https://coursera.org/verify/professional-cert/Z12SRZC1SFCM` },
    { date: B(`Oct. 2026`, `Oct. 2026`), title: `Cisco Certificate in Ethical Hacking`,
      meta: B(`Cisco Networking Academy. Badge Credly.`, `Cisco Networking Academy. Credly badge.`),
      href: `https://www.credly.com/badges/f99758a9-c106-42a8-b814-e2551ff40d23/public_url` },
    { date: B(`26 oct. 2026`, `Oct 26, 2026`), title: `AWS Academy Graduate, Cloud Foundations`,
      meta: B(`AWS Academy. Training badge, 20 heures.`, `AWS Academy. Training badge, 20 hours.`),
      href: `https://www.credly.com/go/fOMfyr07` },
    { date: B(`28 oct. 2026`, `Oct 28, 2026`), title: `AWS Academy Graduate, Cloud Security Foundations`,
      meta: B(`AWS Academy. Training badge, 20 heures.`, `AWS Academy. Training badge, 20 hours.`),
      href: `https://www.credly.com/badges/42f6c1e4-9444-4713-9523-0468af0e27dc/print` },
    { date: `2026`, title: `Oracle Cloud Infrastructure 2026 Foundations Associate`,
      meta: B(`Oracle. Examen 1Z0-1085-26.`, `Oracle. Exam 1Z0-1085-26.`),
      href: `https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=E2F588945ED2CA8F2C30E1E7DB22F2EB957CB1D71C3277F623949CF857E8C9DB` },
    { date: B(`23–25 sept. 2026`, `Sep 23–25, 2026`), title: `KASBAH`,
      meta: B(`Serious game de gestion de crise cyber, EMSI × CyberSup. Cellule 4, pôle Communication. Certificat n° KSB26-6GWRTPJM.`,
              `Cyber crisis management serious game, EMSI × CyberSup. Cell 4, Communication team. Certificate no. KSB26-6GWRTPJM.`),
      href: `https://kasbah.cybersup.ai/certificat/KSB26-6GWRTPJM` },
    { date: B(`Mai 2026`, `May 2026`), title: B(`CTF CyberSpace.ma, 20e place`, `CyberSpace.ma CTF, 20th place`),
      meta: B(`Équipe EMSISTE. Injections SQL, XXE et OSINT.`, `Team EMSISTE. SQL injection, XXE and OSINT.`),
      href: null }
  ];

  window.JOURNEY = [
    { when: B(`Nov. 2026 – aujourd'hui`, `Nov. 2026 – today`),
      title: B(`PFA : Red Teaming VM et conteneurs`, `PFA: VM and container red teaming`),
      org: B(`EMSI Casablanca, en trinôme`, `EMSI Casablanca, team of three`),
      items: B([`Évasion d'isolation et durcissement dans un laboratoire Docker.`, `Détection, supply chain et CI/CD assurés avec Zakaria et Yassine.`],
               [`Isolation escape and hardening in a Docker lab.`, `Detection, supply chain and CI/CD handled with Zakaria and Yassine.`]) },
    { when: B(`Juil.–août 2026`, `Jul.–Aug. 2026`),
      title: B(`Stagiaire sécurité`, `Security intern`),
      org: B(`XPRINT (R&X Tech Print Solutions), Casablanca`, `XPRINT (R&X Tech Print Solutions), Casablanca`),
      items: B([`SOC Wazuh pour un serveur et 15 postes, règles mappées sur MITRE ATT&CK.`, `Plateforme B2B RX Digital Hub : RBAC, durcissement OWASP, tests d'intrusion manuels.`],
               [`Wazuh SOC for one server and 15 workstations, rules mapped to MITRE ATT&CK.`, `RX Digital Hub B2B platform: RBAC, OWASP hardening, manual intrusion tests.`]) },
    { when: B(`Juil.–août 2025`, `Jul.–Aug. 2025`),
      title: B(`Stagiaire à la DSI`, `IT department intern`),
      org: `Attawfiq Micro-Finance (Groupe Banque Populaire)`,
      items: B([`Application web de gestion interne sous Django, interfacée avec GLPI pour le parc informatique.`, `Participation au monitoring des systèmes d'information.`],
               [`Internal management web app on Django, interfaced with GLPI for the IT asset inventory.`, `Contributed to information system monitoring.`]) },
    { when: B(`Depuis 2025`, `Since 2025`),
      title: B(`Fondateur de NutsTree`, `Founder of NutsTree`),
      org: B(`Marque e-commerce marocaine`, `Moroccan e-commerce brand`),
      href: `https://nutstree.ma/`, hrefLabel: `nutstree.ma`,
      items: B([`Fruits secs, miel, noix et coffrets cadeaux, vendus avec paiement à la livraison dans tout le Maroc.`, `Publicité Facebook et Instagram gérée en autonomie.`],
               [`Dried fruits, honey, nuts and gift boxes, sold cash on delivery across Morocco.`, `Facebook and Instagram advertising managed independently.`]) },
    { when: `2022 – 2027`,
      title: B(`Cycle d'ingénieur d'État, option cybersécurité`, `State engineering degree, cybersecurity track`),
      org: `EMSI Casablanca`,
      items: B([`Ingénierie informatique et réseaux.`, `Semestre en cours : Ethical Hacking, forensique numérique, sécurité cloud, protocoles de sécurité et cryptanalyse, audit, gestion des risques, IA pour la cybersécurité.`],
               [`Computer science and networks engineering.`, `Current semester: ethical hacking, digital forensics, cloud security, security protocols and cryptanalysis, audit, risk management, AI for cybersecurity.`]) }
  ];
})();
