/* Contenu du portfolio : modifier ici pour mettre à jour le site. */
window.DATA = {

ui: {
  demo: "Voir la démo", read: "Lire l'article", stack: "Stack", note: "Schéma illustratif : les données et le code du client restent confidentiels.",
  pause: "Pause", play: "Lecture", pauseAria: "Mettre la démo en pause", playAria: "Reprendre la démo", step: "Étape",
  all: "Toutes", copied: "Adresse copiée", close: "Fermer", verify: "Vérifier sur Trailblazer",
  cols: ["Systèmes","System APIs","Process APIs","Experience APIs","Canaux"],
  chan: ["Salesforce","Agentforce","Portail client"],
  title: "Mehdi Hamiche · Ingénieur intégration MuleSoft",
  desc: "Mehdi Hamiche, ingénieur intégration MuleSoft chez 2PACE à Paris : API-led, CI/CD, MUnit, sécurité des API, Salesforce. 25 certifications Salesforce, MuleSoft et Informatica.",
  langBtn: "EN", langAria: "Switch to English", scroll: "Faites défiler le schéma horizontalement."
},

stack: [
  { title: "Intégration et API", items: [
    ["MuleSoft Anypoint Platform","brand:mulesoft"], ["API-led (System, Process, Experience)","tabler:stack-2"], ["RAML","logos:raml"], ["DataWeave","tabler:transform"],
    ["CloudHub 2.0","tabler:cloud-computing"], ["MUnit","tabler:test-pipe"], ["MuleSoft IDP","tabler:file-search"], ["API REST et SOAP","tabler:api"], ["Postman","logos:postman-icon"] ]},
  { title: "Salesforce", items: [
    ["Apex","logos:salesforce"], ["Web services REST/SOAP","tabler:world-www"], ["OAuth2","logos:oauth"], ["SFDX","tabler:terminal-2"], ["Agentforce","img:agentforce.png"], ["Data 360","img:data360.png"], ["OmniStudio","img:omnistudio.png"] ]},
  { title: "DevOps et sécurité", items: [
    ["Bitbucket Pipelines","logos:bitbucket"], ["Azure DevOps","logos:azure-icon"], ["GitHub Actions","logos:github-actions"], ["Git","logos:git-icon"],
    ["Politiques de sécurité d'API","tabler:shield-lock"], ["SSO Microsoft Entra ID","logos:microsoft-icon"], ["Okta","logos:okta-icon"] ]},
  { title: "Data et systèmes", items: [
    ["Informatica IDMC et MDM","img:informatica.png"], ["Power BI","logos:microsoft-power-bi"], ["Talend","si:talend"], ["SAP","logos:sap"], ["Sage X3","si:sage"],
    ["Dynamics","logos:microsoft-icon"], ["HubSpot","logos:hubspot"], ["Edicom","tabler:send"], ["Factur-X, UBL, CII","tabler:file-invoice"] ]},
  { title: "Bases de données", items: [
    ["MySQL","logos:mysql"], ["PostgreSQL","logos:postgresql"], ["MongoDB","logos:mongodb-icon"] ]},
  { title: "Outils", items: [
    ["Android Studio","logos:android-icon"], ["Visual Studio Code","logos:visual-studio-code"], ["Anypoint Studio","brand:mulesoft"], ["GitLab","logos:gitlab"], ["GitHub","logos:github-icon"] ]}
],

timeline: [
  { date: "févr. 2025 — aujourd'hui", title: "Ingénieur intégration MuleSoft", org: "2PACE, Paris (CDI)", kind: "Poste", open: true,
    body: `<ul>
      <li><b>Diagnostic médical</b> : audit de maturité MuleSoft, puis industrialisation (CI/CD, MUnit, sécurité, SSO). <a href="#/missions/audit-industrialisation">Voir la démo</a></li>
      <li><b>Diagnostic médical</b> : facturation électronique France et Allemagne, étude batch vers événementiel. <a href="#/missions/efactu-diagnostic">Voir la démo</a></li>
      <li><b>Industrie / BTP</b> : facturation électronique, du design à la mise en production. <a href="#/missions/efactu-btp">Voir la démo</a></li>
      <li><b>Industrie / BTP</b> : migration Paie et NetCash, dossier de migration et design technique. <a href="#/missions/paie-netcash">Voir la démo</a></li>
      <li><b>Groupe multi-filiales</b> : intégration de 5 CRM au CRM groupe Salesforce. <a href="#/missions/multi-crm">Voir la démo</a></li>
      <li><b>ADALTRA</b> : intégrations Salesforce en Apex. <a href="#/missions/apex-adaltra">Voir la démo</a></li>
      <li><b>Interne 2PACE</b> : intégration Whoz, Slack et Salesforce, référent technique de consultants juniors, formation MuleSoft IDP. <a href="#/missions/interne-2pace">Voir la démo</a></li>
    </ul>` },
  { date: "sept. 2023 — juin 2025", title: "Master MIAGE", org: "Université Paris Cité, UFR Mathématiques et Informatique", kind: "Formation",
    body: `<ul><li>Gestion de projets informatiques</li><li>Développement logiciel avancé</li><li>Analyse et conception de systèmes d'information</li><li>Bases de données et big data</li><li>Business intelligence et prise de décision</li></ul>` },
  { date: "sept. 2019 — mars 2025", title: "Hôte d'accueil", org: "Basic-Fit, Aubervilliers", kind: "Poste",
    body: `<ul><li>Premier point de contact des membres : accueil, orientation et réponses à leurs questions</li><li>Suivi des abonnements et des paiements</li><li>Gestion multitâche et priorisation des demandes, en équipe, dans un environnement dynamique</li></ul>` },
  { date: "sept. 2018 — janv. 2023", title: "Licence Informatique", org: "Université Paris Cité, UFR Mathématiques et Informatique", kind: "Formation",
    body: `<ul><li>Programmation en Java, Python et C++</li><li>Développement web avec HTML, CSS et JavaScript</li><li>Algorithmes et structures de données</li><li>Gestion de bases de données</li><li>Introduction à l'intelligence artificielle et à la robotique</li></ul>` },
  { date: "2016", title: "Baccalauréat", org: "Lycée Henri Wallon, Aubervilliers", kind: "Formation", body: "" }
],

/* ---------- Missions 2PACE : scènes animées ---------- */
missions: [
{
  slug: "audit-industrialisation", wide: true, tag: "Diagnostic médical", period: "janv. 2026 — juin 2026",
  title: "Audit et industrialisation MuleSoft",
  summary: "Audit de maturité de la plateforme MuleSoft, puis mise en œuvre de la roadmap : CI/CD, tests, sécurité et SSO.",
  stack: ["MuleSoft","Bitbucket Pipelines","MUnit","CloudHub 2.0","Entra ID","Okta"],
  story: {"actors":[{"id":"dev","x":95,"y":100,"logo":"tabler:code","name":"Développeur","role":"modifie le code"},{"id":"bb","x":95,"y":285,"logo":"logos:bitbucket","name":"Bitbucket","role":"teste et déploie"},{"id":"any","x":400,"y":190,"logo":"brand:mulesoft","name":"CloudHub 2.0","role":"héberge les API MuleSoft","hub":true},{"id":"apps","x":705,"y":105,"logo":"tabler:building-factory-2","name":"Applications","role":"utilisent les API"},{"id":"entra","x":705,"y":265,"logo":"logos:microsoft-icon","name":"Entra ID","small":true},{"id":"okta","x":705,"y":340,"logo":"logos:okta-icon","name":"Okta","small":true}],"links":[["dev","bb"],["bb","any"],["any","apps"],["entra","any","dash"],["okta","any","dash"]],"steps":[{"cap":"J'ai d'abord passé en revue toute la plateforme MuleSoft existante, en français et en anglais.","tech":"Audit de maturité, maturity gap","on":["any","apps"],"lit":[["any","apps"]],"panel":{"t":"list","at":300,"gap":380,"items":[["tabler:map-2","Flux"],["tabler:server","Environnements"],["tabler:heartbeat","Exploitation"],["tabler:shield-check","Gouvernance"],["tabler:chart-bar","Écarts de maturité"]]}},{"cap":"Chaque modification du code part dans une chaîne automatique Bitbucket, que j'ai construite de A à Z.","tech":"Pipeline CI/CD Bitbucket","on":["dev","bb"],"moves":[{"path":["dev","bb"],"tok":{"ic":"tabler:git-commit","t":"Modification"},"n":2,"gap":1300,"hop":800}],"panel":{"t":"steps","at":900,"gap":550,"items":[["tabler:hammer","Construire"],["tabler:test-pipe","Tester"],["tabler:cloud-upload","Déployer"]]}},{"cap":"Les tests automatiques vérifient chaque API avant sa mise en ligne. J'en ai délégué une partie à un consultant junior, que j'ai suivi.","tech":"Tests MUnit dans les pipelines, rapports publiés","on":["dev","bb","any"],"moves":[{"path":["dev","bb","any"],"tok":{"ic":"tabler:git-commit","t":"Modification"},"morph":{"ic":"tabler:list-check","t":"Testée"},"n":2,"gap":1300,"hop":700}],"badges":{"bb":[900,"tests OK","ok"]}},{"cap":"La version testée est déployée sur CloudHub 2.0. Une procédure documentée permet de revenir à la version précédente.","tech":"Déploiement CloudHub 2.0, procédure de rollback","on":["bb","any","apps"],"moves":[{"path":["bb","any","apps"],"tok":{"ic":"tabler:rocket","t":"Nouvelle version"},"hop":800,"at":200}],"badges":{"any":[2200,"rollback prêt"]},"toast":[2000,"En production"]},{"cap":"Les API sont protégées par des règles d'accès, et les équipes se connectent à Anypoint avec leur compte d'entreprise.","tech":"Politiques de sécurité des API, SSO avec Entra ID et Okta","on":["entra","okta","any","apps"],"moves":[{"paths":[["entra","any"],["okta","any"]],"tok":{"ic":"tabler:login","t":"Connexion SSO"},"gap":700,"hop":900},{"path":["apps","any"],"tok":{"ic":"tabler:lock","t":"Appel protégé"},"at":1500,"hop":900}],"badges":{"any":[1200,"sécurisé","ok"]}},{"cap":"Des guides permettent à l'équipe du client de reprendre la main.","tech":"Guides d'adoption, plan de migration CloudHub 2.0","on":["dev","bb","any","apps"],"lit":[["dev","bb"],["bb","any"],["any","apps"]],"panel":{"t":"list","at":250,"gap":450,"items":[["tabler:book","Guide CI/CD et rollback"],["tabler:book","Guide MUnit"],["tabler:book","Guide SSO Anypoint"],["tabler:book","Plan de migration CloudHub 2.0"]]}}]},
  details: [
    ["Ce que j'ai fait", `<ul>
      <li>Analyses de l'audit de maturité rédigées en <b>français et en anglais</b> : cartographie des flux, environnements et pipelines, RUN, interfaces, gouvernance, maturity gap.</li>
      <li>Appui de l'architecte sur les interviews métiers et la roadmap.</li>
      <li>Pipeline <b>CI/CD Bitbucket</b> de A à Z avec procédure de rollback.</li>
      <li>Tests <b>MUnit</b> intégrés aux pipelines ; lot MUnit délégué et suivi auprès d'un consultant junior.</li>
      <li>Politique de <b>sécurité des API</b>, <b>SSO</b> Anypoint avec Entra ID et Okta, plan de migration CloudHub 2.0.</li>
      <li>Guides d'adoption repris par l'équipe du client.</li></ul>`]
  ]
},
{
  slug: "efactu-diagnostic", tag: "Diagnostic médical", period: "juil. 2026 — aujourd'hui",
  title: "Facturation électronique et évolution du SI",
  summary: "Factures électroniques France et Allemagne validées avec les schematrons officiels, et passage du batch à l'événementiel.",
  stack: ["MuleSoft","Factur-X","UBL","CII","Sage X3","Dynamics"],
  story: {"actors":[{"id":"sage","x":95,"y":105,"logo":"si:sage","name":"Sage X3","role":"l'ERP, qui émet les factures"},{"id":"dyn","x":95,"y":315,"logo":"logos:microsoft-icon","name":"Dynamics","role":"le CRM"},{"id":"mule","x":295,"y":210,"logo":"brand:mulesoft","name":"MuleSoft","role":"traduit les factures","hub":true},{"id":"fr","x":520,"y":90,"logo":"brand:fr","name":"France","small":true},{"id":"de","x":520,"y":330,"logo":"brand:de","name":"Allemagne","small":true},{"id":"val","x":722,"y":210,"logo":"tabler:shield-check","name":"Contrôle","role":"règles officielles"}],"links":[["sage","mule"],["dyn","mule"],["mule","fr"],["mule","de"],["fr","val"],["de","val"]],"steps":[{"cap":"Une facture part de l'ERP Sage X3. MuleSoft la traduit : chaque information trouve sa case dans le format officiel.","tech":"Mapping Factur-X, UBL et CII","on":["sage","mule"],"moves":[{"path":["sage","mule"],"tok":{"ic":"tabler:file-invoice","t":"Facture"},"at":150,"hop":900}],"panel":{"t":"list","at":800,"gap":380,"items":[["tabler:file-text","N° de facture → BT-1"],["tabler:calendar-event","Date → BT-2"],["tabler:cash","Devise → BT-5"],["tabler:building","Vendeur → BG-4"]]}},{"cap":"Deux pays, deux formats : MuleSoft produit la facture attendue en France et celle attendue en Allemagne.","tech":"Factures électroniques France et Allemagne","on":["sage","mule","fr","de"],"moves":[{"paths":[["sage","mule","fr"],["sage","mule","de"]],"tok":{"ic":"tabler:file-invoice","t":"Facture"},"morph":[{"ic":"brand:fr","t":"Facture FR"},{"ic":"brand:de","t":"Facture DE"}],"gap":900,"hop":750}]},{"cap":"Avant tout envoi, chaque facture est vérifiée avec les règles officielles de son pays.","tech":"Validation par les schematrons officiels","on":["fr","de","val"],"moves":[{"paths":[["fr","val"],["de","val"]],"tok":[{"ic":"brand:fr","t":"Facture FR"},{"ic":"brand:de","t":"Facture DE"}],"gap":700,"hop":900,"at":200}],"toast":[2300,"Factures conformes"]},{"cap":"Dynamics et Sage X3 échangent aujourd'hui par lots. J'ai étudié le passage au temps réel, avec des mécanismes qui résistent aux pannes.","tech":"Étude batch vers événementiel, patterns de résilience","on":["dyn","mule","sage"],"moves":[{"path":["dyn","mule","sage"],"tok":{"ic":"tabler:bolt","t":"Mise à jour"},"n":3,"gap":950,"hop":480}],"panel":{"t":"vs","rows":[["Par lots",[8,42,76],"tabler:clock"],["En temps réel",[5,13,21,29,37,45,53,61,69,77,85,93],"tabler:bolt"]]}},{"cap":"Avant la mise à jour de Sage X3, un plan de tests vérifie que chaque flux fonctionne toujours.","tech":"Plan de régression avant l'upgrade de Sage X3","on":["sage","mule"],"lit":[["sage","mule"]],"badges":{"sage":[300,"mise à jour"]},"panel":{"t":"list","at":500,"gap":500,"items":[["tabler:list-check","Flux impactés recensés"],["tabler:checklist","Scénarios de test par flux"],["tabler:shield-check","Validation avant la mise à jour"]]}}]},
  details: [
    ["Ce que j'ai fait", `<ul>
      <li><b>Facturation électronique France et Allemagne</b> validée avec les schematrons officiels.</li>
      <li>Analyse du code existant en séparant ce qui relève du code, des données de test et des décisions métier.</li>
      <li>Étude du passage du <b>batch à l'événementiel</b> entre Dynamics et Sage X3, avec des patterns de résilience.</li>
      <li><b>Plan de régression</b> avant l'upgrade de Sage X3.</li></ul>`]
  ]
},
{
  slug: "efactu-btp", tag: "Industrie / BTP", period: "avr. 2026 — sept. 2026",
  title: "Facturation électronique",
  summary: "Dématérialisation fiscale menée du design à la mise en production, puis passée à l'équipe de run.",
  stack: ["MuleSoft","Factur-X","UBL","Edicom","SharePoint"],
  story: {"actors":[{"id":"fact","x":100,"y":200,"logo":"tabler:file-invoice","name":"Facturation","role":"le logiciel qui émet les factures"},{"id":"mule","x":390,"y":200,"logo":"brand:mulesoft","name":"MuleSoft","role":"convertit et transporte","hub":true},{"id":"edi","x":700,"y":105,"logo":"tabler:send","name":"Edicom","role":"plateforme de facturation électronique"},{"id":"sp","x":700,"y":300,"logo":"logos:microsoft-icon","name":"SharePoint","role":"l'espace de documents"},{"id":"run","x":100,"y":370,"logo":"tabler:users","name":"Équipe de run","role":"surveille les flux","small":true}],"links":[["fact","mule"],["mule","edi"],["mule","sp"],["mule","run","dash"]],"steps":[{"cap":"Avant d'écrire une ligne de code, chaque information de la facture est rattachée au format officiel. Ce qui manque est consigné dans un rapport.","tech":"Design technique, mapping Factur-X / UBL","on":["fact","mule"],"moves":[{"path":["fact","mule"],"tok":{"ic":"tabler:file-invoice","t":"Facture"},"at":150,"hop":900}],"panel":{"t":"list","at":700,"gap":420,"items":[["tabler:file-text","N° de facture"],["tabler:calendar-event","Date d'émission"],["tabler:receipt","Montant TTC"],["tabler:alert-triangle","Manques consignés"]]}},{"cap":"Une facture est émise : MuleSoft la convertit au format électronique officiel et l'envoie à Edicom.","tech":"Factur-X (PDF + XML), flux d'émission","on":["fact","mule","edi"],"moves":[{"path":["fact","mule","edi"],"tok":{"ic":"tabler:file-invoice","t":"Facture"},"morph":{"ic":"tabler:file-certificate","t":"Factur-X"},"n":2,"gap":1250,"hop":700}],"toast":[2700,"Facture transmise à Edicom"]},{"cap":"Dans l'autre sens, les factures reçues arrivent d'Edicom et sont rangées automatiquement dans SharePoint.","tech":"Flux de réception, en production","on":["edi","mule","sp"],"moves":[{"path":["edi","mule","sp"],"tok":{"ic":"tabler:file-invoice","t":"Facture reçue"},"morph":{"ic":"tabler:folder-check","t":"Rangée"},"n":2,"gap":1250,"hop":700}],"toast":[2700,"Rangée dans SharePoint"]},{"cap":"Chaque modification passe par une chaîne automatique : construite, testée, puis déployée.","tech":"Pipelines CI/CD pour les flux SharePoint et Edicom","on":["mule","edi","sp"],"lit":[["mule","edi"],["mule","sp"]],"panel":{"t":"steps","at":250,"gap":600,"items":[["tabler:hammer","Construire"],["tabler:list-check","Tester"],["tabler:cloud-upload","Déployer"],["tabler:rocket","En production"]]},"toast":[2600,"Flux en production"]},{"cap":"Une fois les flux en production, je les ai documentés et confiés à l'équipe qui les surveille au quotidien.","tech":"Passation à l'équipe de run","on":["mule","run","edi","sp"],"lit":[["mule","edi"],["mule","sp"]],"moves":[{"path":["mule","run"],"tok":{"ic":"tabler:book","t":"Documentation"},"at":300,"hop":1100}],"toast":[1700,"Flux confiés à l'équipe de run"]}]},
  details: [
    ["Ce que j'ai fait", `<ul>
      <li>Design technique de la dématérialisation fiscale et <b>mapping Factur-X / UBL</b>, avec un rapport des éléments manquants avant développement.</li>
      <li><b>Pipelines CI/CD</b> pour les flux SharePoint et Edicom.</li>
      <li>Émission vers Edicom et flux de réception <b>mis en production</b>, puis passation à l'équipe de run.</li></ul>`]
  ]
},
{
  slug: "paie-netcash", tag: "Industrie / BTP", period: "nov. 2026 — aujourd'hui",
  title: "Migration Paie et NetCash",
  summary: "Dossier de migration et design technique des flux Paie et NetCash, présentés au client, puis préparation du build.",
  stack: ["MuleSoft","Azure DevOps"],
  story: {"actors":[{"id":"old","x":105,"y":190,"logo":"tabler:server","name":"Flux actuels","role":"Paie et NetCash"},{"id":"mule","x":400,"y":190,"logo":"brand:mulesoft","name":"MuleSoft","role":"les futurs flux","hub":true},{"id":"client","x":700,"y":110,"logo":"tabler:users","name":"Client","role":"ses équipes"},{"id":"azure","x":700,"y":290,"logo":"logos:azure-icon","name":"Azure DevOps","role":"les dépôts de code"}],"links":[["old","mule","dash"],["mule","client"],["mule","azure"]],"steps":[{"cap":"Les flux Paie et NetCash doivent être migrés. J'ai d'abord recensé et chiffré chaque flux.","tech":"Dossier de migration et chiffrage","on":["old","mule"],"moves":[{"path":["old","mule"],"tok":[{"ic":"tabler:report-money","t":"Flux Paie"},{"ic":"tabler:cash","t":"Flux NetCash"}],"n":2,"gap":1000,"hop":900}],"panel":{"t":"list","at":1400,"gap":450,"items":[["tabler:file-spreadsheet","Inventaire des flux"],["tabler:cash","Chiffrage"],["tabler:file-text","Dossier de migration"]]}},{"cap":"Le design technique, qui décrit comment chaque flux fonctionnera dans MuleSoft, a été présenté au client.","tech":"Design technique","on":["mule","client"],"moves":[{"path":["mule","client"],"tok":{"ic":"tabler:presentation","t":"Design technique"},"at":300,"hop":1100}],"toast":[1800,"Design présenté au client"]},{"cap":"Le build se prépare avec les équipes du client : un point chaque semaine et des dépôts de code sur Azure DevOps.","tech":"Préparation du build, dépôts Azure DevOps","on":["mule","client","azure"],"lit":[["mule","client"]],"moves":[{"path":["mule","azure"],"tok":{"ic":"tabler:git-branch","t":"Dépôts"},"at":300,"hop":1000}],"badges":{"client":[500,"point hebdo"]}}]},
  details: [
    ["Ce que j'ai fait", `<ul>
      <li><b>Dossier de migration</b> et chiffrage des flux Paie et NetCash.</li>
      <li><b>Design technique</b> présenté au client.</li>
      <li>Préparation du build avec les équipes du client : point hebdomadaire, dépôts Azure DevOps.</li></ul>`]
  ]
},

{
  slug: "multi-crm", wide: true, tag: "Groupe multi-filiales", period: "janv. 2026 — aujourd'hui",
  title: "Intégration multi-CRM vers Salesforce",
  summary: "Cinq CRM de filiales synchronisés avec le CRM groupe Salesforce. Livré en autonomie, référence MuleSoft de 2PACE.",
  stack: ["MuleSoft","API-led","DataWeave","Salesforce","HubSpot","Pipedrive"],
  story: {"actors":[{"id":"dyn","x":105,"y":60,"logo":"logos:microsoft-icon","name":"Dynamics","small":true},{"id":"hub","x":105,"y":135,"logo":"logos:hubspot","name":"HubSpot","small":true},{"id":"pipe","x":105,"y":210,"logo":"brand:pipedrive","name":"Pipedrive","small":true},{"id":"boond","x":105,"y":285,"logo":"tabler:building","name":"BoondManager","small":true},{"id":"sell","x":105,"y":360,"logo":"tabler:building-skyscraper","name":"Sellsy","small":true},{"id":"mule","x":380,"y":210,"logo":"brand:mulesoft","name":"MuleSoft","role":"met tout au même format","hub":true},{"id":"sf","x":715,"y":210,"logo":"logos:salesforce","name":"Salesforce","role":"le CRM du groupe"}],"links":[["dyn","mule"],["hub","mule"],["pipe","mule"],["boond","mule"],["sell","mule"],["mule","sf"]],"steps":[{"cap":"Le groupe compte cinq filiales, chacune avec son propre outil de suivi des clients. Le groupe, lui, travaille dans Salesforce.","tech":"5 CRM de filiales, 1 CRM groupe","on":["dyn","hub","pipe","boond","sell","sf"],"badges":{"dyn":[300,"1"],"hub":[550,"2"],"pipe":[800,"3"],"boond":[1050,"4"],"sell":[1300,"5"]},"toast":[1900,"5 outils à relier au CRM du groupe"]},{"cap":"Chaque outil décrit un client à sa façon. MuleSoft récupère les fiches de chaque filiale et les met toutes au format du groupe.","tech":"Une System API par CRM, mapping dynamique par filiale (DataWeave)","on":["dyn","hub","pipe","boond","sell","mule","sf"],"moves":[{"paths":[["dyn","mule","sf"],["hub","mule","sf"],["pipe","mule","sf"],["boond","mule","sf"],["sell","mule","sf"]],"tok":[{"ic":"logos:microsoft-icon","t":"Fiche Dynamics"},{"ic":"logos:hubspot","t":"Fiche HubSpot"},{"ic":"brand:pipedrive","t":"Fiche Pipedrive"},{"ic":"tabler:building","t":"Fiche Boond"},{"ic":"tabler:building-skyscraper","t":"Fiche Sellsy"}],"morph":{"ic":"logos:salesforce","t":"Format groupe"},"gap":470,"hop":640}],"toast":[3000,"Un seul format pour les 5 filiales"]},{"cap":"Comptes, contacts et échanges avec les clients arrivent dans le CRM du groupe.","tech":"Synchronisation des comptes, contacts et interactions","on":["hub","pipe","dyn","mule","sf"],"moves":[{"paths":[["hub","mule","sf"],["pipe","mule","sf"],["dyn","mule","sf"]],"tok":[{"ic":"tabler:building","t":"Compte"},{"ic":"tabler:user-check","t":"Contact"},{"ic":"tabler:messages","t":"Échange"}],"gap":650,"hop":720}],"badges":{"sf":[2900,"à jour","ok"]}},{"cap":"Les données remontent la nuit par lots, ou en temps réel dès qu'une fiche change.","tech":"Synchronisation en batch et en événementiel","on":["hub","mule","sf"],"moves":[{"path":["hub","mule","sf"],"tok":{"ic":"tabler:bolt","t":"Modification"},"n":3,"gap":950,"hop":480}],"panel":{"t":"vs","rows":[["La nuit, par lots",[8,42,76],"tabler:moon"],["En temps réel",[5,13,21,29,37,45,53,61,69,77,85,93],"tabler:bolt"]]}},{"cap":"Si un envoi échoue, il n'est pas perdu : il est mis de côté puis repris.","tech":"Gestion des erreurs et reprise sur incident","on":["pipe","mule","sf"],"moves":[{"path":["pipe","mule","sf"],"tok":{"ic":"tabler:user-check","t":"Contact"},"fail":{"hop":1,"t":"Échec d'envoi","w":"Reprise"},"at":150,"hop":700}],"toast":[2900,"Envoi rattrapé"]},{"cap":"Chaque filiale a été testée avec son propre cahier de tests. Intégration livrée en autonomie.","tech":"Tests d'intégration multi-CRM, référence MuleSoft de 2PACE","on":["dyn","hub","pipe","boond","sell","mule","sf"],"lit":[["dyn","mule"],["hub","mule"],["pipe","mule"],["boond","mule"],["sell","mule"],["mule","sf"]],"badges":{"dyn":[300,"✓","ok"],"hub":[600,"✓","ok"],"pipe":[900,"✓","ok"],"boond":[1200,"✓","ok"],"sell":[1500,"✓","ok"]},"toast":[2200,"5 filiales testées"]}]},
  details: [
    ["Ce que j'ai fait", `<ul>
      <li>Architecture d'intégration modulaire : API <b>System, Process et Experience</b>, logique commune et <b>mappings dynamiques par filiale</b>.</li>
      <li>Synchronisation des comptes, contacts et interactions <b>en batch et en événementiel</b>, avec gestion des erreurs et reprise sur incident.</li>
      <li>Tests d'intégration multi-CRM et cahiers de tests par filiale.</li>
      <li>Standards d'intégration et documentation technique partagés avec les équipes du groupe.</li>
      <li>Livré <b>en autonomie</b> avec revue de l'architecte ; intégration reprise comme <b>référence MuleSoft</b> dans un support client 2PACE.</li></ul>`]
  ]
},
{
  slug: "apex-adaltra", tag: "ADALTRA", period: "mars 2025 — sept. 2025",
  title: "Intégrations Salesforce en Apex",
  summary: "Appels d'API externes depuis Salesforce et web services exposés aux systèmes tiers, déployés avec SFDX.",
  stack: ["Apex","REST","SOAP","OAuth2","SFDX"],
  story: {"actors":[{"id":"ext","x":105,"y":95,"logo":"tabler:world","name":"API externes","role":"services d'autres éditeurs"},{"id":"sf","x":400,"y":225,"logo":"logos:salesforce","name":"Salesforce","role":"code Apex","hub":true},{"id":"sys","x":700,"y":95,"logo":"tabler:server","name":"Systèmes tiers","role":"appellent Salesforce"},{"id":"mw","x":105,"y":355,"logo":"tabler:plug-connected","name":"Équipe middleware","small":true},{"id":"sfdx","x":700,"y":355,"logo":"tabler:terminal-2","name":"SFDX","small":true}],"links":[["sf","ext"],["sys","sf"],["mw","sf","dash"],["sf","sfdx","dash"]],"steps":[{"cap":"Salesforce va chercher des données chez des services extérieurs, avec une connexion sécurisée, puis les range dans ses propres champs.","tech":"Appels Apex, OAuth2 et clé d'API, mapping des données","on":["sf","ext"],"moves":[{"path":["sf","ext","sf"],"tok":{"ic":"tabler:key","t":"Demande"},"morph":{"ic":"tabler:database","t":"Données"},"n":2,"gap":1500,"hop":800}]},{"cap":"Dans l'autre sens, Salesforce propose des services que les systèmes tiers peuvent appeler.","tech":"Web services REST et SOAP exposés","on":["sys","sf"],"moves":[{"path":["sys","sf","sys"],"tok":{"ic":"tabler:api","t":"Appel"},"morph":{"ic":"tabler:check","t":"Réponse"},"n":2,"gap":1500,"hop":800}]},{"cap":"Quand un appel échoue, l'erreur est gérée et tracée pour être corrigée.","tech":"Gestion des erreurs, logs, résolution d'incidents","on":["sf","ext"],"moves":[{"path":["sf","ext"],"tok":{"ic":"tabler:key","t":"Demande"},"fail":{"hop":0,"t":"Erreur","w":"Erreur tracée","stop":true,"wait":1300},"at":200,"hop":900}],"toast":[2600,"Incident analysé"]},{"cap":"Les interfaces sont définies avec l'équipe middleware, puis le code est déployé avec SFDX.","tech":"Définition des interfaces, déploiements SFDX","on":["mw","sf","sfdx"],"moves":[{"path":["mw","sf"],"tok":{"ic":"tabler:file-text","t":"Interface"},"at":200,"hop":900},{"path":["sf","sfdx"],"tok":{"ic":"tabler:code","t":"Code Apex"},"at":1500,"hop":900}],"toast":[2700,"Déployé"]}]},
  details: [
    ["Ce que j'ai fait", `<ul>
      <li>Classes <b>Apex</b> orientées intégration : orchestration, gestion des erreurs, logs.</li>
      <li>Intégration d'API externes dans Salesforce (<b>OAuth2</b>, clé d'API, mapping des données).</li>
      <li>Web services Salesforce <b>REST et SOAP</b> exposés aux systèmes externes.</li>
      <li>Contribution à la définition des interfaces et des patterns d'intégration, avec l'équipe middleware.</li>
      <li>Résolution d'incidents d'intégration et déploiements <b>SFDX</b>.</li></ul>`]
  ]
},
{
  slug: "interne-2pace", tag: "Interne 2PACE", period: "depuis avr. 2025",
  title: "Projets et pratique MuleSoft",
  summary: "Intégration Whoz, Slack et Salesforce, référent technique de consultants juniors et formation MuleSoft IDP.",
  stack: ["MuleSoft","DataWeave","Salesforce","Slack","Git"],
  story: {"actors":[{"id":"whoz","x":100,"y":110,"logo":"tabler:users","name":"Whoz","role":"staffing des consultants"},{"id":"slack","x":100,"y":290,"logo":"logos:slack-icon","name":"Slack","role":"messagerie"},{"id":"mule","x":395,"y":200,"logo":"brand:mulesoft","name":"MuleSoft","role":"transforme les données","hub":true},{"id":"sf","x":712,"y":200,"logo":"logos:salesforce","name":"Salesforce","role":"le CRM"},{"id":"team","x":560,"y":370,"logo":"tabler:school","name":"Consultants juniors","small":true}],"links":[["whoz","mule"],["slack","mule"],["mule","sf"],["mule","team","dash"]],"steps":[{"cap":"Projet interne : MuleSoft récupère les données de Whoz et de Slack, les transforme et les envoie dans Salesforce.","tech":"API Whoz et Slack, DataWeave, connecteurs Salesforce et Slack","on":["whoz","slack","mule","sf"],"moves":[{"paths":[["whoz","mule","sf"],["slack","mule","sf"]],"tok":[{"ic":"tabler:users","t":"Données Whoz"},{"ic":"logos:slack-icon","t":"Données Slack"}],"morph":{"ic":"logos:salesforce","t":"Format Salesforce"},"gap":1000,"hop":750}]},{"cap":"Le code est versionné sous Git, testé et stabilisé.","tech":"Git, intégration continue, débogage","on":["mule","sf"],"lit":[["mule","sf"]],"panel":{"t":"steps","at":300,"gap":650,"items":[["tabler:git-branch","Versionner"],["tabler:test-pipe","Tester"],["tabler:check","Stabiliser"]]}},{"cap":"Je suis référent technique de consultants juniors : suivi, relecture de code et montée en compétence sur MUnit.","tech":"Référent technique, relecture de code, MUnit","on":["mule","team"],"moves":[{"path":["mule","team"],"tok":[{"ic":"tabler:code","t":"Relecture de code"},{"ic":"tabler:test-pipe","t":"MUnit"}],"n":2,"gap":1400,"hop":900}]},{"cap":"J'ai co-animé la formation MuleSoft IDP et contribué à la base documentaire de la BU MuleSoft.","tech":"Formation IDP, documentation CI/CD, déroulé d'un projet MuleSoft","on":["mule","team"],"panel":{"t":"list","at":300,"gap":500,"items":[["tabler:presentation","Formation MuleSoft IDP"],["tabler:book","Base documentaire CI/CD"],["tabler:file-text","Déroulé d'un projet MuleSoft"]]},"moves":[{"path":["mule","team"],"tok":{"ic":"tabler:presentation","t":"Formation IDP"},"at":200,"hop":1000}]}]},
  details: [
    ["Intégration Whoz, Slack et Salesforce (avr. — août 2025)", `<ul>
      <li>Extraction des données via les API Whoz et Slack, transformation <b>DataWeave</b>.</li>
      <li>Flows et sub-flows Mule, connecteurs Salesforce et Slack.</li>
      <li>Débogage, tests et stabilisation ; code sous Git avec des pratiques d'intégration continue.</li></ul>`],
    ["Pratique MuleSoft", `<ul>
      <li><b>Référent technique</b> de consultants juniors : suivi, relecture de code, montée en compétence sur MUnit.</li>
      <li><b>Formation MuleSoft IDP</b> : démo co-animée et API de démo.</li>
      <li>Base documentaire de la BU MuleSoft (CI/CD Bitbucket, Azure DevOps, GitHub Actions) et support « Déroulé d'un projet MuleSoft ».</li>
      <li>Workshop Informatica MDM Customer 360, Lab MuleSoft.</li>
      <li>Renforts : plan de migration vers MuleSoft pour un groupe industriel, interface Napta.</li></ul>`]
  ]
}
],

/* ---------- Réalisations techniques : diaporamas ---------- */
projects: [
{
  slug: "analyse-ventes-jeux-video", title: "Analyse des ventes de jeux vidéo", period: "avr. 2024 — mai 2024",
  summary: "Analyse et visualisation d'un jeu de données Kaggle pour faire ressortir les tendances du marché.",
  stack: ["SAP","Python","Pandas","Jupyter"], cover: "videogame-sales-analysis-year-and-top10", frame: "browser",
  slides: [
    ["videogame-sales-analysis-year-and-top10","Ventes par année et top 10 des jeux les plus vendus"],
    ["videogame-sales-analysis-publisher","Ventes mondiales par éditeur"],
    ["videogame-sales-analysis-genre","Ventes mondiales par genre"],
    ["videogame-sales-analysis-genre-and-platform","Ventes par genre et par plateforme"],
    ["videogame-sales-analysis-region","Ventes par région"]
  ],
  details: [["Ce que j'ai fait", `<ul><li>Import et nettoyage du jeu de données Kaggle (valeurs manquantes, anomalies).</li><li>Statistiques descriptives par plateforme, genre et éditeur.</li><li>Visualisations interactives des tendances dans le temps et par région.</li><li>Modèles de machine learning pour prédire les ventes futures.</li></ul>`]]
},
{
  slug: "evaluation-risques-cyber", title: "Évaluation de risques cyber", period: "avr. 2024 — juin 2024",
  summary: "Application qui évalue les risques cyber par secteur à partir des techniques MITRE ATT&CK et génère des rapports.",
  stack: ["Python","Pandas","Jupyter","Matplotlib","Seaborn"], cover: "cyber-risk-assessment-home", frame: "browser",
  slides: [
    ["cyber-risk-assessment-home","Page d'accueil de l'application"],
    ["cyber-risk-assessment-report","Exemple de rapport téléchargé"],
    ["cyber-risk-assessment-report2","Détail d'un rapport"]
  ],
  details: [["Ce que j'ai fait", `<ul><li>Évaluation des risques cyber propres à chaque secteur d'activité.</li><li>Estimation des coûts potentiels d'une attaque et simulation d'attaques.</li><li>Rapports détaillés incluant les techniques MITRE ATT&amp;CK.</li><li>Calculateur de primes d'assurance selon les mesures de sécurité en place.</li><li>Téléchargement des données brutes.</li></ul>`]]
},
{
  slug: "tournoi-league-of-legends", title: "Plateforme de tournois League of Legends", period: "janv. 2024 — avr. 2024",
  summary: "Plateforme pour créer et gérer des tournois : inscriptions, matchs et classements.",
  stack: ["Node.js","JavaScript","HTML/CSS","MongoDB"], cover: "capture2-league-of-legends-tournament", frame: "browser",
  slides: [
    ["capture1-league-of-legends-tournament","Page d'inscription au tournoi"],
    ["capture2-league-of-legends-tournament","Inscription selon le type d'utilisateur"],
    ["capture3-league-of-legends-tournament","Profil utilisateur"]
  ],
  details: [["Ce que j'ai fait", `<ul><li>Création de tournois : nom, date, nombre d'équipes.</li><li>Inscription des équipes.</li><li>Planification des matchs avec mise à jour des scores en temps réel.</li><li>Classements selon les performances.</li><li>Backend Node.js et données dans MongoDB.</li></ul>`]]
},
{
  slug: "application-meteo", title: "Application météo pour événements extrêmes", period: "sept. 2023 — janv. 2024",
  summary: "Application mobile de prévisions et d'alertes pour les tempêtes, inondations, canicules et séismes.",
  stack: ["Flutter","Dart","Firebase","API météo"], cover: "weather-app-home", frame: "phone",
  slides: [
    ["weather-app-home","Accueil"],["weather-app-forecast","Prévisions"],["weather-app-alerts","Alertes"],
    ["weather-app-earthquake","Séismes"],["weather-app-settings","Paramètres"]
  ],
  details: [["Ce que j'ai fait", `<ul><li>Prévisions en temps réel pour les événements extrêmes.</li><li>Alertes et notifications push via Firebase.</li><li>Personnalisation des types d'événements suivis.</li><li>Intégration d'API météorologiques.</li></ul>`]]
},
{
  slug: "kourte", title: "Kourte, traçage de trajets", period: "janv. 2022 — juin 2022",
  summary: "Application Android qui trace et enregistre les trajets, avec un site web complémentaire.",
  stack: ["Java","Android Studio","XML"], cover: "kourte-app-home", frame: "phone",
  slides: [
    ["kourte-app-home","Accueil"],["kourte-app-start-tracking","Démarrer un tracé"],["kourte-app-download","Télécharger un tracé"],
    ["kourte-app-history","Historique des trajets"],["kourte-app-favorites","Trajets favoris"],["kourte-app-delete","Supprimer un trajet"],
    ["kourte-app-registration","Formulaire d'enregistrement","browser"]
  ],
  details: [["Ce que j'ai fait", `<ul><li>Tracé précis : adresse, heure, date, type de route, distance et durée.</li><li>Historique des 5 derniers tracés dans l'application.</li><li>Usages adaptés : marchandises fragiles, personnes à mobilité réduite, enfants.</li><li>Site web complémentaire pour consulter tous les anciens tracés.</li></ul>`]]
},
{
  slug: "alignement-sequences", title: "Alignement de séquences en bio-informatique", period: "janv. 2021 — juin 2021",
  summary: "Outil d'alignement global, multiple et local de séquences biologiques.",
  stack: ["Python","R","Java","SQL","HTML/CSS"], cover: "sequence-alignment-home", frame: "browser",
  slides: [
    ["sequence-alignment-home","Accueil de l'interface"],
    ["sequence-alignment-global-alignment","Alignement global"],
    ["sequence-alignment-global-alignment2","Exemple d'alignement global"],
    ["sequence-alignment-multiple-alignment","Alignement multiple"],
    ["sequence-alignment-multiple-alignment3","Exemple d'alignement multiple"]
  ],
  details: [["Ce que j'ai fait", `<ul><li>Algorithmes de Needleman-Wunsch (global) et de Smith-Waterman (local).</li><li>Alignement multiple de séquences.</li><li>Réseaux bayésiens pour la modélisation des données séquentielles.</li><li>Interface de saisie et de visualisation, base SQL des séquences.</li></ul>`]]
}
],

/* ---------- Certifications ---------- */
articles: [
  { title: "MuleSoft Intelligent Document Processing (IDP) : la solution parfaite pour automatiser et optimiser la gestion des documents",
    source: "Blog 2PACE", date: "août 2025", url: "https://www.2pace.fr/mulesoft-idp-la-solution-pour-optimiser-la-gestion-de-documents/",
    summary: "Comment MuleSoft IDP combine IA, OCR et traitement du langage pour extraire les données de factures ou de contrats et les envoyer vers un ERP ou un CRM, avec des cas d'usage en finance, assurance, santé et secteur public." },
  { title: "Guide complet des certifications Salesforce : laquelle choisir et comment l'obtenir ?",
    source: "2PACE Academy", date: "avr. 2025", url: "https://academy.2pace.fr/blog/certifications-salesforce-laquelle-choisir-comment-lobtenir/",
    summary: "Les principales certifications Salesforce, du profil Administrateur au profil Architecte, à qui elles s'adressent, comment les préparer et ce qu'elles coûtent." }
],

certGroups: ["Architecture","MuleSoft","Plateforme","IA et Data","Industries","Informatica"],
certs: [
  ["Application Architect","application-architect","sept. 2025","Architecture"],
  ["System Architect","system-architect","janv. 2026","Architecture"],
  ["Platform Integration Architect","integration-architect","janv. 2026","Architecture"],
  ["Platform Data Architect","data-architect","sept. 2025","Architecture"],
  ["Sharing and Visibility Architect","sharing-visibility-architect","juil. 2025","Architecture"],
  ["Identity and Access Management Architect","iam-architect","déc. 2025","Architecture"],
  ["Development Lifecycle and Deployment Architect","dev-lifecycle-architect","janv. 2026","Architecture"],
  ["MuleSoft Developer II","mulesoft-developer-2","mars 2026","MuleSoft"],
  ["MuleSoft Hyperautomation Developer","mulesoft-hyperautomation","mai 2026","MuleSoft"],
  ["MuleSoft Developer","mulesoft-developer","mars 2025","MuleSoft"],
  ["Platform Developer II","platform-developer-2","juin 2025","Plateforme"],
  ["Platform Developer","platform-developer","avr. 2025","Plateforme"],
  ["Platform App Builder","platform-app-builder","juin 2025","Plateforme"],
  ["Platform Administrator","platform-administrator","mars 2025","Plateforme"],
  ["Agentforce Specialist","agentforce-specialist","févr. 2025","IA et Data"],
  ["Data 360 Consultant","data-360-consultant","mars 2025","IA et Data"],
  ["Agentforce Financial Services (accréditation)","agentforce-financial-services","sept. 2025","IA et Data"],
  ["AI Associate","ai-associate","févr. 2025","IA et Data","retirée par Salesforce"],
  ["OmniStudio Consultant","omnistudio-consultant","mai 2025","Industries"],
  ["OmniStudio Developer","omnistudio-developer","mai 2025","Industries"],
  ["CDGC Foundation","informatica-cdgc","nov. 2026","Informatica"],
  ["IDMC Foundation","informatica-idmc","oct. 2026","Informatica"],
  ["MDM SaaS Foundation","informatica-mdm-saas","oct. 2026","Informatica"],
  ["Data Engineering Foundation","@infa","oct. 2026","Informatica"],
  ["Cloud Data Integration for PowerCenter Developers Foundation","@infa","déc. 2026","Informatica","","CDI pour PowerCenter"]
]
};
Object.assign(window.DATA, { examples: [{"pick": "une fiche client", "src": ["logos:hubspot", "HubSpot", "l'outil d'une filiale"], "dst": ["logos:salesforce", "Salesforce", "l'outil du groupe"], "a": ["tabler:address-book", "Fiche client"], "b": ["tabler:address-book", "Fiche client"], "say": "Une fiche client passe de HubSpot à Salesforce.", "m": "multi-crm"}, {"pick": "une facture à envoyer", "src": ["si:sage", "Sage X3", "le logiciel de gestion"], "dst": ["tabler:file-certificate", "Facture électronique", "au format officiel"], "a": ["tabler:file-invoice", "Facture"], "b": ["tabler:file-certificate", "Facture conforme"], "say": "Une facture Sage X3 passe au format officiel.", "m": "efactu-diagnostic"}, {"pick": "une facture reçue", "src": ["tabler:send", "Edicom", "la plateforme de factures"], "dst": ["logos:microsoft-icon", "SharePoint", "l'espace de documents"], "a": ["tabler:file-invoice", "Facture reçue"], "b": ["tabler:folder-check", "Facture rangée"], "say": "Une facture reçue se range dans SharePoint.", "m": "efactu-btp"}], hub: ["MuleSoft", "traduit et transporte"], mainTools: [["brand:mulesoft", "MuleSoft"], ["logos:salesforce", "Salesforce"], ["img:agentforce.png", "Agentforce"], ["img:informatica.png", "Informatica"], ["logos:postman-icon", "Postman"], ["logos:bitbucket", "Bitbucket"], ["logos:azure-icon", "Azure DevOps"], ["logos:git-icon", "Git"]] });
Object.assign(window.DATA.ui, {"det": "Détails", "voir": "Voir cette mission", "more": "Le détail de la mission", "since": "depuis", "now": "aujourd'hui", "prev": "Précédent", "next": "Suivant"});
Object.assign(window.DATA, { rows: {"audit-industrialisation": {"big": "Des mises en ligne testées et automatiques.", "tok": "tabler:git-commit", "n": [["a", "logos:bitbucket", "Le code", 17, 46, 30, "b"], ["b", "tabler:list-check", "Les tests", 50, 46, 30, "b"], ["c", "brand:mulesoft", "En ligne", 83, 46, 30, "b"]], "l": [["a", "b"], ["b", "c"]]}, "efactu-diagnostic": {"big": "Une facture aux normes, en France comme en Allemagne.", "tok": "tabler:file-invoice", "n": [["a", "si:sage", "Sage X3", 17, 47, 30, "b"], ["m", "brand:mulesoft", "MuleSoft", 48, 47, 32, "b"], ["f", "brand:fr", "France", 76, 26, 24, "r"], ["d", "brand:de", "Allemagne", 76, 72, 24, "r"]], "l": [["a", "m"], ["m", "f"], ["m", "d"]]}, "efactu-btp": {"big": "Des factures qui se rangent toutes seules.", "tok": "tabler:file-invoice", "n": [["a", "tabler:send", "Edicom", 17, 46, 30, "b"], ["m", "brand:mulesoft", "MuleSoft", 50, 46, 32, "b"], ["c", "logos:microsoft-icon", "SharePoint", 83, 46, 30, "b"]], "l": [["a", "m"], ["m", "c"]]}, "paie-netcash": {"big": "Tout recenser avant de migrer la paie.", "tok": "tabler:file-text", "n": [["a", "tabler:report-money", "Paie", 24, 26, 24, "l"], ["b", "tabler:cash", "NetCash", 24, 72, 24, "l"], ["m", "tabler:clipboard-check", "Inventaire et chiffrage", 52, 47, 30, "b"], ["c", "tabler:file-text", "Design technique", 83, 47, 30, "b"]], "l": [["a", "m"], ["b", "m"], ["m", "c"]]}, "multi-crm": {"big": "Cinq filiales, cinq outils, un seul Salesforce.", "tok": "tabler:address-book", "n": [["a", "logos:microsoft-icon", "Dynamics", 23, 12, 15, "l"], ["b", "logos:hubspot", "HubSpot", 23, 31, 15, "l"], ["c", "brand:pipedrive", "Pipedrive", 23, 50, 15, "l"], ["d", "tabler:building", "Boond", 23, 69, 15, "l"], ["e", "tabler:building-skyscraper", "Sellsy", 23, 88, 15, "l"], ["m", "brand:mulesoft", "MuleSoft", 53, 47, 32, "b"], ["s", "logos:salesforce", "Salesforce", 83, 47, 32, "b"]], "l": [["a", "m"], ["b", "m"], ["c", "m"], ["d", "m"], ["e", "m"], ["m", "s"]]}, "apex-adaltra": {"big": "Salesforce ouvert sur l'extérieur.", "tok": "tabler:database", "n": [["a", "tabler:world", "API externes", 17, 46, 28, "b"], ["s", "logos:salesforce", "Salesforce", 50, 46, 34, "b"], ["c", "tabler:server", "Autres systèmes", 83, 46, 28, "b"]], "l": [["a", "s"], ["c", "s"]]}, "interne-2pace": {"big": "Whoz et Slack reliés à Salesforce.", "tok": "tabler:database", "n": [["a", "tabler:users", "Whoz", 24, 26, 24, "l"], ["b", "logos:slack-icon", "Slack", 24, 72, 24, "l"], ["m", "brand:mulesoft", "MuleSoft", 52, 47, 32, "b"], ["s", "logos:salesforce", "Salesforce", 83, 47, 32, "b"]], "l": [["a", "m"], ["b", "m"], ["m", "s"]]}} });
