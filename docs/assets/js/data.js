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
    ["MuleSoft Anypoint Platform","img:mulesoft.png"], ["API-led (System, Process, Experience)","tabler:stack-2"], ["RAML","logos:raml"], ["DataWeave","tabler:transform"],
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
    ["Android Studio","logos:android-icon"], ["Visual Studio Code","logos:visual-studio-code"], ["Eclipse","logos:eclipse-icon"], ["Jupyter","logos:jupyter"], ["GitLab","logos:gitlab"], ["GitHub","logos:github-icon"] ]}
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
  scene: {
    nodes: [
      {id:"dev",x:70,y:85,label:"Développeur"},{id:"repo",x:200,y:85,label:"Bitbucket"},
      {id:"build",x:330,y:85,label:"Build"},{id:"munit",x:460,y:85,label:"MUnit"},
      {id:"deploy",x:590,y:85,label:"CloudHub 2.0"},{id:"prod",x:720,y:85,label:"Production"},
      {id:"rollback",x:590,y:175,label:"Rollback"},
      {id:"idp",x:330,y:175,label:"Entra ID / Okta"},{id:"pol",x:460,y:175,label:"Politiques API"}
    ],
    edges: [["dev","repo"],["repo","build"],["build","munit"],["munit","deploy"],["deploy","prod"],["deploy","rollback","dash"],["idp","pol"],["pol","prod"]],
    steps: [
      {cap:"L'audit cartographie la plateforme existante, en français et en anglais.", on:[], flow:[],
       w:{t:"checks",items:["Cartographie des flux","Environnements et pipelines","RUN et supervision","Gouvernance","Maturity gap"]}},
      {cap:"Chaque commit déclenche le pipeline Bitbucket, construit de A à Z.", on:["dev","repo","build"], flow:[["dev","repo"],["repo","build"]],
       w:{t:"code",lines:["<span class=k>pipelines:</span>","  <span class=k>branches:</span>","    <span class=s>develop</span>:","      - step: <span class=k>build</span>","      - step: <span class=k>munit</span>","      - step: <span class=k>deploy</span>  <span class=c># CloudHub 2.0</span>"]}},
      {cap:"Les tests MUnit couvrent les API et publient leurs rapports dans le pipeline.", on:["build","munit"], flow:[["build","munit"]],
       w:{t:"checks",items:["Tests MUnit sur les API","Rapports publiés dans le pipeline","Lot suivi avec un consultant junior"]}},
      {cap:"Déploiement sur CloudHub 2.0, avec une procédure de rollback documentée.", on:["munit","deploy","prod","rollback"], flow:[["munit","deploy"],["deploy","prod"]],
       w:{t:"pipe",stages:["build","munit","deploy","production"],back:"rollback"}},
      {cap:"Les API sont protégées par des politiques, et l'accès à Anypoint passe par le SSO.", on:["idp","pol","prod"], flow:[["idp","pol"],["pol","prod"]],
       w:{t:"checks",items:["Politiques de sécurité appliquées aux API","SSO Anypoint avec Microsoft Entra ID","SSO Anypoint avec Okta"]}},
      {cap:"Des guides d'adoption permettent à l'équipe du client de reprendre la main.", on:["dev","repo","build","munit","deploy","prod"], flow:[["dev","repo"],["repo","build"],["build","munit"],["munit","deploy"],["deploy","prod"]],
       w:{t:"checks",items:["Guide CI/CD Bitbucket et procédure de rollback","Guide MUnit et template de projet","Guide SSO Anypoint","Plan de migration CloudHub 2.0"]}}
    ]
  },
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
  slug: "efactu-diagnostic", tag: "Diagnostic médical", period: "2026 — aujourd'hui",
  title: "Facturation électronique et évolution du SI",
  summary: "Factures électroniques France et Allemagne validées avec les schematrons officiels, et passage du batch à l'événementiel.",
  stack: ["MuleSoft","Factur-X","UBL","CII","Sage X3","Dynamics"],
  scene: {
    nodes: [
      {id:"erp",x:90,y:60,label:"Sage X3"},{id:"dyn",x:90,y:190,label:"Dynamics"},
      {id:"mule",x:320,y:125,label:"MuleSoft"},
      {id:"fr",x:540,y:60,label:"Facture France"},{id:"de",x:540,y:190,label:"Facture Allemagne"},
      {id:"sch",x:725,y:125,label:"Schematrons"}
    ],
    edges: [["erp","mule"],["dyn","mule"],["mule","fr"],["mule","de"],["fr","sch"],["de","sch"]],
    steps: [
      {cap:"Les factures partent de l'ERP et sont transformées dans MuleSoft.", on:["erp","mule"], flow:[["erp","mule"]],
       w:{t:"map",rows:[["Numéro de facture","BT-1"],["Date d'émission","BT-2"],["Devise","BT-5"],["Vendeur","BG-4"],["Acheteur","BG-7"]]}},
      {cap:"Deux sorties : le format attendu en France et celui attendu en Allemagne.", on:["mule","fr","de"], flow:[["mule","fr"],["mule","de"]],
       w:{t:"checks",items:["Factur-X / UBL / CII pour la France","Format attendu pour l'Allemagne"]}},
      {cap:"Chaque facture est validée avec les schematrons officiels avant envoi.", on:["fr","de","sch"], flow:[["fr","sch"],["de","sch"]],
       w:{t:"checks",items:["Validation schematron France","Validation schematron Allemagne","Écarts documentés avant développement"]}},
      {cap:"Étude du passage du batch à l'événementiel entre Dynamics et Sage X3.", on:["dyn","mule","erp"], flow:[["dyn","mule"],["erp","mule"]],
       w:{t:"tl"}},
      {cap:"Un plan de régression sécurise l'upgrade de Sage X3.", on:["erp","mule"], flow:[["erp","mule"]],
       w:{t:"checks",items:["Flux impactés recensés","Scénarios de test par flux","Validation avant l'upgrade"]}}
    ]
  },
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
  scene: {
    nodes: [
      {id:"src",x:90,y:55,label:"Factures émises"},{id:"sp",x:90,y:195,label:"SharePoint"},
      {id:"mule",x:330,y:125,label:"MuleSoft"},{id:"edi",x:570,y:55,label:"Edicom"},
      {id:"run",x:640,y:195,label:"Équipe de run"}
    ],
    edges: [["src","mule"],["mule","edi"],["edi","mule","ret"],["mule","sp"],["mule","run","dash"]],
    steps: [
      {cap:"Design technique et mapping : les éléments manquants sont documentés avant de coder.", on:["src","mule"], flow:[],
       w:{t:"map",rows:[["Numéro de facture","BT-1"],["Date d'émission","BT-2"],["Devise","BT-5"],["Total TTC","BT-112"]]}},
      {cap:"Pipelines CI/CD pour les flux SharePoint et Edicom.", on:["mule","sp","edi"], flow:[],
       w:{t:"pipe",stages:["build","tests","deploy","production"]}},
      {cap:"Émission : la facture Factur-X est poussée vers Edicom.", on:["src","mule","edi"], flow:[["src","mule"],["mule","edi"]],
       w:{t:"checks",items:["Factur-X générée","Envoi vers Edicom"]}},
      {cap:"Réception : le flux entrant tourne en production.", on:["edi","mule","sp"], flow:[["edi","mule"],["mule","sp"]],
       w:{t:"checks",items:["Facture reçue d'Edicom","Dépôt dans SharePoint","Flux en production"]}},
      {cap:"Passation à l'équipe de run.", on:["mule","run"], flow:[["mule","run"]],
       w:{t:"checks",items:["Documentation des flux","Passation à l'équipe de run"]}}
    ]
  },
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
  scene: {
    nodes: [
      {id:"paie",x:90,y:60,label:"Flux Paie"},{id:"net",x:90,y:190,label:"Flux NetCash"},
      {id:"mig",x:330,y:125,label:"Dossier de migration"},{id:"des",x:540,y:125,label:"Design technique"},
      {id:"build",x:720,y:125,label:"Build"}
    ],
    edges: [["paie","mig"],["net","mig"],["mig","des"],["des","build","dash"]],
    steps: [
      {cap:"Les flux Paie et NetCash à migrer alimentent le dossier de migration.", on:["paie","net","mig"], flow:[["paie","mig"],["net","mig"]],
       w:{t:"checks",items:["Flux Paie","Flux NetCash"]}},
      {cap:"Dossier de migration et chiffrage des flux.", on:["mig"], flow:[],
       w:{t:"checks",items:["Dossier de migration","Chiffrage des flux"]}},
      {cap:"Design technique, présenté au client.", on:["mig","des"], flow:[["mig","des"]],
       w:{t:"checks",items:["Design technique","Présentation au client"]}},
      {cap:"Préparation du build avec les équipes du client.", on:["des","build"], flow:[["des","build"]],
       w:{t:"checks",items:["Point hebdomadaire avec le client","Dépôts Azure DevOps"]}}
    ]
  },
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
  scene: {
    nodes: [
      {id:"dyn",x:72,y:30,label:"Dynamics"},{id:"hub",x:72,y:82,label:"HubSpot"},{id:"pipe",x:72,y:134,label:"Pipedrive"},
      {id:"boond",x:72,y:186,label:"BoondManager"},{id:"sell",x:72,y:238,label:"Sellsy"},
      {id:"sys",x:262,y:134,label:"System APIs",sub:"sys-*-api"},{id:"prc",x:432,y:134,label:"Process API",sub:"prc-sales-api"},
      {id:"exp",x:600,y:134,label:"Experience API"},{id:"sf",x:735,y:134,label:"Salesforce",sub:"CRM groupe"},
      {id:"err",x:432,y:238,label:"Reprise sur incident"}
    ],
    edges: [["dyn","sys"],["hub","sys"],["pipe","sys"],["boond","sys"],["sell","sys"],["sys","prc"],["prc","exp"],["exp","sf"],["prc","err","dash"],["err","prc","ret"]],
    steps: [
      {cap:"Cinq filiales, cinq CRM différents à rapprocher du CRM groupe.", on:["dyn","hub","pipe","boond","sell","sf"], flow:[],
       w:{t:"checks",items:["Dynamics","HubSpot","Pipedrive","BoondManager","Sellsy"]}},
      {cap:"Une System API par CRM isole chaque source.", on:["dyn","hub","pipe","boond","sell","sys"], flow:[["dyn","sys"],["hub","sys"],["pipe","sys"],["boond","sys"],["sell","sys"]],
       w:{t:"code",lines:["<span class=c>/accounts</span>","  get:     <span class=c># lit les comptes de la filiale</span>","  post:    <span class=c># crée ou met à jour</span>","<span class=c>/contacts</span>","  get:","<span class=c>/interactions</span>","  get:"]}},
      {cap:"La Process API applique un mapping dynamique, propre à chaque filiale.", on:["sys","prc"], flow:[["sys","prc"]],
       w:{t:"code",lines:["<span class=k>%dw 2.0</span>","<span class=k>var</span> rules = p(<span class=s>\"mapping.\" ++ vars.filiale</span>)","---","{","  Name:   payload[rules.name],","  Phone:  payload[rules.phone],","  Filiale__c: vars.filiale","}"]}},
      {cap:"L'Experience API alimente le CRM groupe Salesforce.", on:["prc","exp","sf"], flow:[["prc","exp"],["exp","sf"]],
       w:{t:"checks",items:["Comptes","Contacts","Interactions"]}},
      {cap:"Synchronisation en batch et en événementiel, avec reprise sur incident.", on:["prc","err"], flow:[["prc","err","err"],["err","prc"]],
       w:{t:"tl"}},
      {cap:"Tests d'intégration multi-CRM, avec un cahier de tests par filiale.", on:["dyn","hub","pipe","boond","sell","sys","prc","exp","sf"], flow:[["dyn","sys"],["hub","sys"],["pipe","sys"],["boond","sys"],["sell","sys"],["sys","prc"],["prc","exp"],["exp","sf"]],
       w:{t:"checks",items:["Cahier de tests Dynamics","Cahier de tests HubSpot","Cahier de tests Pipedrive","Cahier de tests BoondManager","Cahier de tests Sellsy"]}}
    ]
  },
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
  scene: {
    nodes: [
      {id:"oauth",x:120,y:50,label:"Serveur OAuth2"},{id:"ext",x:120,y:200,label:"API externe"},
      {id:"sf",x:400,y:125,label:"Salesforce",sub:"Apex"},
      {id:"tiers",x:680,y:50,label:"Système tiers"},{id:"log",x:680,y:200,label:"Logs d'intégration"}
    ],
    edges: [["sf","oauth"],["oauth","sf","ret"],["sf","ext"],["ext","sf","ret"],["tiers","sf"],["sf","log","dash"]],
    steps: [
      {cap:"Salesforce obtient un jeton OAuth2 avant d'appeler l'API externe.", on:["sf","oauth"], flow:[["sf","oauth"],["oauth","sf"]],
       w:{t:"code",lines:["HttpRequest req = <span class=k>new</span> HttpRequest();","req.setEndpoint(<span class=s>'callout:Partner/token'</span>);","req.setMethod(<span class=s>'POST'</span>);","HttpResponse res = <span class=k>new</span> Http().send(req);"]}},
      {cap:"Appel de l'API externe et mapping des données dans Salesforce.", on:["sf","ext"], flow:[["sf","ext"],["ext","sf"]],
       w:{t:"map",rows:[["external.id","Account.External_Id__c"],["external.name","Account.Name"],["external.status","Account.Status__c"]]}},
      {cap:"Des web services REST et SOAP exposent Salesforce aux systèmes tiers.", on:["tiers","sf"], flow:[["tiers","sf"]],
       w:{t:"code",lines:["<span class=k>@RestResource</span>(urlMapping=<span class=s>'/orders/*'</span>)","<span class=k>global with sharing class</span> OrderService {","  <span class=k>@HttpPost</span>","  <span class=k>global static</span> Id create(OrderDto o) { ... }","}"]}},
      {cap:"Orchestration, gestion des erreurs et logs pour diagnostiquer chaque appel.", on:["sf","log"], flow:[["sf","log"]],
       w:{t:"checks",items:["Orchestration des appels","Gestion des erreurs","Logs d'intégration"]}},
      {cap:"Déploiement avec SFDX, en lien avec l'équipe middleware.", on:["sf"], flow:[],
       w:{t:"code",lines:["$ sf project deploy start --source-dir force-app","<span class=c>Deploying...</span>","<span class=s>Status: Succeeded</span>"]}}
    ]
  },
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
  scene: {
    nodes: [
      {id:"whoz",x:100,y:60,label:"API Whoz"},{id:"slackin",x:100,y:190,label:"API Slack"},
      {id:"mule",x:360,y:125,label:"Flows Mule",sub:"flows et sub-flows"},
      {id:"sf",x:640,y:60,label:"Salesforce"},{id:"slack",x:640,y:190,label:"Slack"}
    ],
    edges: [["whoz","mule"],["slackin","mule"],["mule","sf"],["mule","slack"]],
    steps: [
      {cap:"Extraction des données par les API Whoz et Slack.", on:["whoz","slackin","mule"], flow:[["whoz","mule"],["slackin","mule"]],
       w:{t:"checks",items:["API Whoz","API Slack"]}},
      {cap:"Normalisation et enrichissement des données en DataWeave.", on:["mule"], flow:[],
       w:{t:"code",lines:["<span class=k>%dw 2.0</span>","<span class=k>output</span> application/json","---","payload map (p) -> {","  email: lower(p.email),","  name:  trim(p.firstName ++ <span class=s>\" \"</span> ++ p.lastName)","}"]}},
      {cap:"Connecteurs Salesforce et Slack pour pousser le résultat.", on:["mule","sf","slack"], flow:[["mule","sf"],["mule","slack"]],
       w:{t:"checks",items:["Connecteur Salesforce","Connecteur Slack"]}},
      {cap:"Tests, débogage et stabilisation, code versionné sous Git.", on:["whoz","slackin","mule","sf","slack"], flow:[["whoz","mule"],["slackin","mule"],["mule","sf"],["mule","slack"]],
       w:{t:"pipe",stages:["git push","tests","deploy"]}}
    ]
  },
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
