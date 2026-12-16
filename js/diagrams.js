/* Simplified inline SVG diagrams. Each takes (lang, uid) and returns an SVG string; styling lives in css/projects.css. */
(function () {
  const T = (lang, fr, en) => (lang === "en" ? en : fr);

  const defs = (id) => `<defs>
    <marker id="${id}-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="dg-head"/></marker>
    <marker id="${id}-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="dg-head dg-head--red"/></marker>
  </defs>`;

  const node = (x, y, w, h, title, sub) => `
    <rect class="dg-node" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/>
    <text class="dg-text" x="${x + 16}" y="${y + 21}">${title}</text>
    ${sub ? `<text class="dg-sub" x="${x + 16}" y="${y + 39}">${sub}</text>` : ""}`;

  const down = (id, x, y1, y2) => `<line class="dg-flow" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" marker-end="url(#${id}-g)"/>`;

  window.DIAGRAMS = {
    lab(lang, id) {
      const L = (fr, en) => T(lang, fr, en);
      return `<svg viewBox="0 0 400 322" role="img" aria-label="${L("Topologie du laboratoire segmenté : une DMZ, une application relais et un réseau interne", "Segmented lab topology: a DMZ, a relay application and an internal network")}">${defs(id)}
        <rect class="dg-frame" x="1" y="8" width="398" height="116" rx="12"/>
        <text class="dg-sub" x="14" y="28">DMZ</text>
        ${node(14, 44, 96, 54, "attacker", "red team")}
        ${node(150, 44, 128, 54, "reverse_proxy", "nginx")}
        ${node(292, 44, 96, 54, L("sonde", "probe"), "tcpdump")}
        <line class="dg-attack" x1="112" y1="71" x2="147" y2="71" marker-end="url(#${id}-r)"/>
        <text class="dg-lab" x="130" y="62" text-anchor="middle">scan</text>
        <line class="dg-flow" x1="278" y1="71" x2="292" y2="71" stroke-dasharray="3 3"/>
        ${down(id, 214, 98, 146)}
        ${node(150, 148, 128, 52, "app_front", L("DMZ + interne", "DMZ + internal"))}
        <text class="dg-lab" x="290" y="170">${L("seul pont entre", "only bridge")}</text>
        <text class="dg-lab" x="290" y="187">${L("les deux réseaux", "between networks")}</text>
        <line class="dg-attack" x1="30" y1="98" x2="30" y2="216"/>
        <line class="dg-attack" x1="24" y1="218" x2="36" y2="230" stroke-dasharray="none"/>
        <line class="dg-attack" x1="36" y1="218" x2="24" y2="230" stroke-dasharray="none"/>
        <text class="dg-def" x="44" y="172">${L("accès direct", "direct access")}</text>
        <text class="dg-def" x="44" y="189">${L("bloqué", "blocked")}</text>
        <rect class="dg-frame" x="1" y="224" width="398" height="90" rx="12"/>
        <line class="dg-ctl" x1="16" y1="224" x2="384" y2="224"/>
        <text class="dg-sub" x="14" y="248">${L("Réseau interne", "Internal network")}</text>
        <text class="dg-def" x="386" y="248" text-anchor="end">internal: true</text>
        ${down(id, 214, 200, 240)}
        ${node(150, 252, 128, 52, "db_internal", "PostgreSQL")}
        <text class="dg-def" x="292" y="274">${L("aucun port", "no published")}</text>
        <text class="dg-def" x="292" y="291">${L("publié", "port")}</text>
      </svg>`;
    },

    shield(lang, id) {
      const ys = [44, 114, 184, 254];
      return `<svg viewBox="0 0 400 324" role="img" aria-label="${T(lang, "Les quatre conteneurs d'AI Cyber Shield", "The four containers of AI Cyber Shield")}">${defs(id)}
        <rect class="dg-frame" x="0" y="8" width="400" height="308" rx="12"/>
        <text class="dg-sub" x="14" y="28">Docker Compose · ${T(lang, "4 conteneurs", "4 containers")}</text>
        ${node(24, ys[0], 352, 48, T(lang, "Passerelle SMTP", "SMTP gateway"), "Sendmail + Milter")}
        ${down(id, 200, ys[0] + 48, ys[1] - 2)}
        ${node(24, ys[1], 352, 48, T(lang, "Classification des messages", "Message classification"), T(lang, "BERT servi par FastAPI, 97,8 % de précision", "BERT served by FastAPI, 97.8% precision"))}
        ${down(id, 200, ys[1] + 48, ys[2] - 2)}
        ${node(24, ys[2], 352, 48, T(lang, "API sécurisée", "Secured API"), T(lang, "Authentification JWT", "JWT authentication"))}
        ${down(id, 200, ys[2] + 48, ys[3] - 2)}
        ${node(24, ys[3], 352, 48, "Dashboard", "React")}
      </svg>`;
    },

    soc(lang, id) {
      const ys = [8, 78, 148, 218];
      return `<svg viewBox="0 0 400 274" role="img" aria-label="${T(lang, "Chaîne de détection Wazuh, des agents aux alertes", "Wazuh detection chain, from agents to alerts")}">${defs(id)}
        ${node(24, ys[0], 352, 48, T(lang, "Serveur et 15 postes", "Server and 15 workstations"), T(lang, "Agents Wazuh", "Wazuh agents"))}
        ${down(id, 200, ys[0] + 48, ys[1] - 2)}
        ${node(24, ys[1], 352, 48, "Wazuh", T(lang, "Collecte, analyse et corrélation des journaux", "Log collection, analysis and correlation"))}
        ${down(id, 200, ys[1] + 48, ys[2] - 2)}
        ${node(24, ys[2], 352, 48, T(lang, "Règles personnalisées", "Custom rules"), T(lang, "T1110 force brute SSH · T1046 découverte réseau", "T1110 SSH brute force · T1046 network discovery"))}
        ${down(id, 200, ys[2] + 48, ys[3] - 2)}
        ${node(24, ys[3], 352, 48, T(lang, "Alertes", "Alerts"), T(lang, "Validées par des attaques simulées", "Validated with simulated attacks"))}
      </svg>`;
    }
  };
})();
