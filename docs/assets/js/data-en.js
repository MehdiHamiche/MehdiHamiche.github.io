/* English content. Same structure as data.js: keep both files in step. */
window.DATA_EN = {
ui: {
  demo: "Watch the demo", read: "Read the article", stack: "Stack", note: "Illustrative diagram: client data and code stay confidential.",
  pause: "Pause", play: "Play", pauseAria: "Pause the demo", playAria: "Resume the demo", step: "Step",
  all: "All", copied: "Address copied", close: "Close", verify: "Verify on Trailblazer",
  cols: ["Systems","System APIs","Process APIs","Experience APIs","Channels"],
  chan: ["Salesforce","Agentforce","Customer portal"],
  title: "Mehdi Hamiche · MuleSoft Integration Engineer",
  desc: "Mehdi Hamiche, MuleSoft integration engineer at 2PACE in Paris: API-led, CI/CD, MUnit, API security, Salesforce. 25 Salesforce, MuleSoft and Informatica certifications.",
  langBtn: "FR", langAria: "Passer en français", scroll: "Scroll the diagram sideways.",
  html: {
    "menu": "Menu", "nav1": "Profile", "nav2": "Career", "nav3": "Engagements", "nav4": "Technical projects", "nav7": "Articles", "nav5": "Certifications", "nav6": "Contact",
    "cv": "Download CV", "role": "MuleSoft Integration Engineer",
    "lead": "I connect CRMs, ERPs and e-invoicing platforms through APIs built to last, from requirements analysis to production. Consultant at 2PACE in Paris, with 25 Salesforce, MuleSoft and Informatica certifications.",
    "cta1": "Get in touch", "cta2": "See my engagements", "tbl": "Trailblazer profile",
    "certs-card": "Certifications", "certs-sub": "Salesforce, MuleSoft and Informatica",
    "live": "<strong>An API-led architecture, in motion.</strong> The systems I integrate, connected through three API layers.",
    "hint": "Hover over a system to follow its flows",
    "h-profil": "Profile", "p-profil": "Integration, Salesforce and data: what I use every day.",
    "intro": "<p>At 2PACE, within the Data federation, I deliver MuleSoft integrations end to end: technical scoping, RAML contracts, System, Process and Experience API development, MUnit tests, CI/CD pipelines and go-live.</p><p>Before MuleSoft, I built Salesforce-side integrations in Apex. My MIAGE master's degree gave me the rest of the toolkit: Python, Java, JavaScript, databases, data analysis and project management.</p>",
    "facts": "<div class=\"fact\"><b>E-invoicing</b><span>France and Germany, from mapping to production</span></div><div class=\"fact\"><b>5 subsidiary CRMs</b><span>integrated into the group's Salesforce CRM, independently</span></div><div class=\"fact\"><b>Application Architect and System Architect</b><span>both Salesforce architect credentials</span></div>",
    "h-parcours": "Career", "p-parcours": "Roles and education, most recent first.",
    "h-missions": "2PACE engagements", "p-missions": "Seven engagements, each with its own animated demo. The diagrams are illustrative: client projects stay confidential.",
    "h-projets": "Technical projects", "p-projets": "Applications and data analyses built during my degrees at Université Paris Cité.", "h-articles": "Articles", "p-articles": "What I publish on MuleSoft and Salesforce.",
    "h-certs": "25 certifications", "p-certs": "20 Salesforce and MuleSoft, 5 Informatica. Click a Salesforce badge to verify it on <a href=\"https://www.salesforce.com/trailblazer/mjav72jtfdceb8t0uc\" target=\"_blank\" rel=\"noopener\">my Trailblazer profile</a>.",
    "rank": "Trailhead rank", "pts-n": "131,575", "pts": "points",
    "fde": "Salesforce programme completed in 2026: three levels, a two-day workshop and a final assignment.",
    "legend": "Agentblazer Legend 2026, the highest level of the Agentblazer programme.",
    "h-contact": "Write to me", "p-contact": "An integration project, a question about my work or an opportunity: email is the shortest path.",
    "copy": "Copy address", "foot1": "© 2026 Mehdi Hamiche, Paris", "foot2": "Designed and built by Mehdi Hamiche"
  }
},

stack: [
  { title: "Integration and APIs", items: [
    ["MuleSoft Anypoint Platform","img:mulesoft.png"], ["API-led (System, Process, Experience)","tabler:stack-2"], ["RAML","logos:raml"], ["DataWeave","tabler:transform"],
    ["CloudHub 2.0","tabler:cloud-computing"], ["MUnit","tabler:test-pipe"], ["MuleSoft IDP","tabler:file-search"], ["REST and SOAP APIs","tabler:api"], ["Postman","logos:postman-icon"] ]},
  { title: "Salesforce", items: [
    ["Apex","logos:salesforce"], ["REST/SOAP web services","tabler:world-www"], ["OAuth2","logos:oauth"], ["SFDX","tabler:terminal-2"], ["Agentforce","img:agentforce.png"], ["Data 360","img:data360.png"], ["OmniStudio","img:omnistudio.png"] ]},
  { title: "DevOps and security", items: [
    ["Bitbucket Pipelines","logos:bitbucket"], ["Azure DevOps","logos:azure-icon"], ["GitHub Actions","logos:github-actions"], ["Git","logos:git-icon"],
    ["API security policies","tabler:shield-lock"], ["Microsoft Entra ID SSO","logos:microsoft-icon"], ["Okta","logos:okta-icon"] ]},
  { title: "Data and systems", items: [
    ["Informatica IDMC and MDM","img:informatica.png"], ["Power BI","logos:microsoft-power-bi"], ["Talend","si:talend"], ["SAP","logos:sap"], ["Sage X3","si:sage"],
    ["Dynamics","logos:microsoft-icon"], ["HubSpot","logos:hubspot"], ["Edicom","tabler:send"], ["Factur-X, UBL, CII","tabler:file-invoice"] ]},
  { title: "Databases", items: [
    ["MySQL","logos:mysql"], ["PostgreSQL","logos:postgresql"], ["MongoDB","logos:mongodb-icon"] ]},
  { title: "Tools", items: [
    ["Android Studio","logos:android-icon"], ["Visual Studio Code","logos:visual-studio-code"], ["Eclipse","logos:eclipse-icon"], ["Jupyter","logos:jupyter"], ["GitLab","logos:gitlab"], ["GitHub","logos:github-icon"] ]}
],

timeline: [
  { date: "Feb 2025 — present", title: "MuleSoft Integration Engineer", org: "2PACE, Paris (permanent contract)", kind: "Role", open: true,
    body: `<ul>
      <li><b>Medical diagnostics</b>: MuleSoft maturity audit, then industrialisation (CI/CD, MUnit, security, SSO). <a href="#/missions/audit-industrialisation">Watch the demo</a></li>
      <li><b>Medical diagnostics</b>: French and German e-invoicing, batch-to-event-driven study. <a href="#/missions/efactu-diagnostic">Watch the demo</a></li>
      <li><b>Industry / construction</b>: e-invoicing, from design to production. <a href="#/missions/efactu-btp">Watch the demo</a></li>
      <li><b>Industry / construction</b>: Payroll and NetCash migration, migration file and technical design. <a href="#/missions/paie-netcash">Watch the demo</a></li>
      <li><b>Multi-subsidiary group</b>: 5 CRMs integrated into the group's Salesforce CRM. <a href="#/missions/multi-crm">Watch the demo</a></li>
      <li><b>ADALTRA</b>: Salesforce integrations in Apex. <a href="#/missions/apex-adaltra">Watch the demo</a></li>
      <li><b>2PACE internal</b>: Whoz, Slack and Salesforce integration, technical mentor to junior consultants, MuleSoft IDP training. <a href="#/missions/interne-2pace">Watch the demo</a></li>
    </ul>` },
  { date: "Sep 2023 — Jun 2025", title: "MIAGE master's degree", org: "Université Paris Cité, Mathematics and Computer Science", kind: "Education",
    body: `<ul><li>IT project management</li><li>Advanced software development</li><li>Information systems analysis and design</li><li>Databases and big data</li><li>Business intelligence and decision-making</li></ul>` },
  { date: "Sep 2019 — Mar 2025", title: "Front desk host", org: "Basic-Fit, Aubervilliers", kind: "Role",
    body: `<ul><li>First point of contact for members: welcome, guidance and answers to their questions</li><li>Membership and payment follow-up</li><li>Multitasking and prioritising requests, as part of a team, in a fast-paced environment</li></ul>` },
  { date: "Sep 2018 — Jan 2023", title: "Bachelor's degree in Computer Science", org: "Université Paris Cité, Mathematics and Computer Science", kind: "Education",
    body: `<ul><li>Programming in Java, Python and C++</li><li>Web development with HTML, CSS and JavaScript</li><li>Algorithms and data structures</li><li>Database management</li><li>Introduction to artificial intelligence and robotics</li></ul>` },
  { date: "2016", title: "French baccalauréat", org: "Lycée Henri Wallon, Aubervilliers", kind: "Education", body: "" }
],

missions: [
{
  slug: "audit-industrialisation", wide: true, tag: "Medical diagnostics", period: "Jan 2026 — Jun 2026",
  title: "MuleSoft audit and industrialisation",
  summary: "Maturity audit of the MuleSoft platform, then roll-out of the roadmap: CI/CD, testing, security and SSO.",
  stack: ["MuleSoft","Bitbucket Pipelines","MUnit","CloudHub 2.0","Entra ID","Okta"],
  scene: {
    nodes: [
      {id:"dev",x:70,y:85,label:"Developer"},{id:"repo",x:200,y:85,label:"Bitbucket"},
      {id:"build",x:330,y:85,label:"Build"},{id:"munit",x:460,y:85,label:"MUnit"},
      {id:"deploy",x:590,y:85,label:"CloudHub 2.0"},{id:"prod",x:720,y:85,label:"Production"},
      {id:"rollback",x:590,y:175,label:"Rollback"},
      {id:"idp",x:330,y:175,label:"Entra ID / Okta"},{id:"pol",x:460,y:175,label:"API policies"}
    ],
    edges: [["dev","repo"],["repo","build"],["build","munit"],["munit","deploy"],["deploy","prod"],["deploy","rollback","dash"],["idp","pol"],["pol","prod"]],
    steps: [
      {cap:"The audit maps the existing platform, in French and English.", on:[], flow:[],
       w:{t:"checks",items:["Flow mapping","Environments and pipelines","Run and monitoring","Governance","Maturity gap"]}},
      {cap:"Every commit triggers the Bitbucket pipeline, built from scratch.", on:["dev","repo","build"], flow:[["dev","repo"],["repo","build"]],
       w:{t:"code",lines:["<span class=k>pipelines:</span>","  <span class=k>branches:</span>","    <span class=s>develop</span>:","      - step: <span class=k>build</span>","      - step: <span class=k>munit</span>","      - step: <span class=k>deploy</span>  <span class=c># CloudHub 2.0</span>"]}},
      {cap:"MUnit tests cover the APIs and publish their reports in the pipeline.", on:["build","munit"], flow:[["build","munit"]],
       w:{t:"checks",items:["MUnit tests on the APIs","Reports published in the pipeline","Workstream run with a junior consultant"]}},
      {cap:"Deployment to CloudHub 2.0, with a documented rollback procedure.", on:["munit","deploy","prod","rollback"], flow:[["munit","deploy"],["deploy","prod"]],
       w:{t:"pipe",stages:["build","munit","deploy","production"],back:"rollback"}},
      {cap:"APIs are protected by policies, and access to Anypoint goes through SSO.", on:["idp","pol","prod"], flow:[["idp","pol"],["pol","prod"]],
       w:{t:"checks",items:["Security policies applied to the APIs","Anypoint SSO with Microsoft Entra ID","Anypoint SSO with Okta"]}},
      {cap:"Adoption guides let the client's team take over.", on:["dev","repo","build","munit","deploy","prod"], flow:[["dev","repo"],["repo","build"],["build","munit"],["munit","deploy"],["deploy","prod"]],
       w:{t:"checks",items:["Bitbucket CI/CD guide and rollback procedure","MUnit guide and project template","Anypoint SSO guide","CloudHub 2.0 migration plan"]}}
    ]
  },
  details: [
    ["What I did", `<ul>
      <li>Wrote the maturity audit analyses in <b>French and English</b>: flow mapping, environments and pipelines, run, interfaces, governance, maturity gap.</li>
      <li>Supported the architect on business interviews and the roadmap.</li>
      <li>Built a <b>Bitbucket CI/CD</b> pipeline from scratch, with a rollback procedure.</li>
      <li><b>MUnit tests</b> built into the pipelines; delegated and oversaw part of the MUnit work with a junior consultant.</li>
      <li><b>API security</b> policy, Anypoint <b>SSO</b> with Entra ID and Okta, CloudHub 2.0 migration plan.</li>
      <li>Adoption guides taken over by the client's team.</li></ul>`]
  ]
},
{
  slug: "efactu-diagnostic", tag: "Medical diagnostics", period: "2026 — present",
  title: "E-invoicing and IS evolution",
  summary: "French and German e-invoices validated against the official schematrons, and a move from batch to event-driven.",
  stack: ["MuleSoft","Factur-X","UBL","CII","Sage X3","Dynamics"],
  scene: {
    nodes: [
      {id:"erp",x:90,y:60,label:"Sage X3"},{id:"dyn",x:90,y:190,label:"Dynamics"},
      {id:"mule",x:320,y:125,label:"MuleSoft"},
      {id:"fr",x:540,y:60,label:"French invoice"},{id:"de",x:540,y:190,label:"German invoice"},
      {id:"sch",x:725,y:125,label:"Schematrons"}
    ],
    edges: [["erp","mule"],["dyn","mule"],["mule","fr"],["mule","de"],["fr","sch"],["de","sch"]],
    steps: [
      {cap:"Invoices leave the ERP and are transformed in MuleSoft.", on:["erp","mule"], flow:[["erp","mule"]],
       w:{t:"map",rows:[["Invoice number","BT-1"],["Issue date","BT-2"],["Currency","BT-5"],["Seller","BG-4"],["Buyer","BG-7"]]}},
      {cap:"Two outputs: the format expected in France and the one expected in Germany.", on:["mule","fr","de"], flow:[["mule","fr"],["mule","de"]],
       w:{t:"checks",items:["Factur-X / UBL / CII for France","Format expected for Germany"]}},
      {cap:"Each invoice is validated against the official schematrons before sending.", on:["fr","de","sch"], flow:[["fr","sch"],["de","sch"]],
       w:{t:"checks",items:["French schematron validation","German schematron validation","Gaps documented before development"]}},
      {cap:"Study of a move from batch to event-driven between Dynamics and Sage X3.", on:["dyn","mule","erp"], flow:[["dyn","mule"],["erp","mule"]],
       w:{t:"tl",labels:["Batch","Event-driven"]}},
      {cap:"A regression plan secures the Sage X3 upgrade.", on:["erp","mule"], flow:[["erp","mule"]],
       w:{t:"checks",items:["Impacted flows listed","Test scenarios per flow","Sign-off before the upgrade"]}}
    ]
  },
  details: [
    ["What I did", `<ul>
      <li><b>French and German e-invoicing</b> validated against the official schematrons.</li>
      <li>Analysed the existing code, separating code, test data and business decisions.</li>
      <li>Studied the move from <b>batch to event-driven</b> between Dynamics and Sage X3, with resilience patterns.</li>
      <li><b>Regression plan</b> ahead of the Sage X3 upgrade.</li></ul>`]
  ]
},
{
  slug: "efactu-btp", tag: "Industry / construction", period: "Apr 2026 — Sep 2026",
  title: "E-invoicing",
  summary: "Tax dematerialisation taken from design to production, then handed over to the run team.",
  stack: ["MuleSoft","Factur-X","UBL","Edicom","SharePoint"],
  scene: {
    nodes: [
      {id:"src",x:90,y:55,label:"Issued invoices"},{id:"sp",x:90,y:195,label:"SharePoint"},
      {id:"mule",x:330,y:125,label:"MuleSoft"},{id:"edi",x:570,y:55,label:"Edicom"},
      {id:"run",x:640,y:195,label:"Run team"}
    ],
    edges: [["src","mule"],["mule","edi"],["edi","mule","ret"],["mule","sp"],["mule","run","dash"]],
    steps: [
      {cap:"Technical design and mapping: missing elements are documented before coding.", on:["src","mule"], flow:[],
       w:{t:"map",rows:[["Invoice number","BT-1"],["Issue date","BT-2"],["Currency","BT-5"],["Total incl. VAT","BT-112"]]}},
      {cap:"CI/CD pipelines for the SharePoint and Edicom flows.", on:["mule","sp","edi"], flow:[],
       w:{t:"pipe",stages:["build","tests","deploy","production"]}},
      {cap:"Outbound: the Factur-X invoice is pushed to Edicom.", on:["src","mule","edi"], flow:[["src","mule"],["mule","edi"]],
       w:{t:"checks",items:["Factur-X generated","Sent to Edicom"]}},
      {cap:"Inbound: the incoming flow runs in production.", on:["edi","mule","sp"], flow:[["edi","mule"],["mule","sp"]],
       w:{t:"checks",items:["Invoice received from Edicom","Stored in SharePoint","Flow in production"]}},
      {cap:"Handover to the run team.", on:["mule","run"], flow:[["mule","run"]],
       w:{t:"checks",items:["Flow documentation","Handover to the run team"]}}
    ]
  },
  details: [
    ["What I did", `<ul>
      <li>Technical design for tax dematerialisation and <b>Factur-X / UBL mapping</b>, with a report on missing elements before development.</li>
      <li><b>CI/CD pipelines</b> for the SharePoint and Edicom flows.</li>
      <li>Outbound flow to Edicom and inbound flow <b>taken to production</b>, then handed over to the run team.</li></ul>`]
  ]
},
{
  slug: "paie-netcash", tag: "Industry / construction", period: "Nov 2026 — present",
  title: "Payroll and NetCash migration",
  summary: "Migration file and technical design for the Payroll and NetCash flows, presented to the client, then build preparation.",
  stack: ["MuleSoft","Azure DevOps"],
  scene: {
    nodes: [
      {id:"paie",x:90,y:60,label:"Payroll flows"},{id:"net",x:90,y:190,label:"NetCash flows"},
      {id:"mig",x:330,y:125,label:"Migration file"},{id:"des",x:540,y:125,label:"Technical design"},
      {id:"build",x:720,y:125,label:"Build"}
    ],
    edges: [["paie","mig"],["net","mig"],["mig","des"],["des","build","dash"]],
    steps: [
      {cap:"The Payroll and NetCash flows to migrate feed the migration file.", on:["paie","net","mig"], flow:[["paie","mig"],["net","mig"]],
       w:{t:"checks",items:["Payroll flows","NetCash flows"]}},
      {cap:"Migration file and flow estimates.", on:["mig"], flow:[],
       w:{t:"checks",items:["Migration file","Flow estimates"]}},
      {cap:"Technical design, presented to the client.", on:["mig","des"], flow:[["mig","des"]],
       w:{t:"checks",items:["Technical design","Presented to the client"]}},
      {cap:"Build preparation with the client's teams.", on:["des","build"], flow:[["des","build"]],
       w:{t:"checks",items:["Weekly meeting with the client","Azure DevOps repositories"]}}
    ]
  },
  details: [
    ["What I did", `<ul>
      <li><b>Migration file</b> and estimates for the Payroll and NetCash flows.</li>
      <li><b>Technical design</b> presented to the client.</li>
      <li>Build preparation with the client's teams: weekly meeting, Azure DevOps repositories.</li></ul>`]
  ]
},

{
  slug: "multi-crm", wide: true, tag: "Multi-subsidiary group", period: "Jan 2026 — present",
  title: "Multi-CRM integration into Salesforce",
  summary: "Five subsidiary CRMs synchronised with the group's Salesforce CRM. Delivered independently, now 2PACE's MuleSoft reference.",
  stack: ["MuleSoft","API-led","DataWeave","Salesforce","HubSpot","Pipedrive"],
  scene: {
    nodes: [
      {id:"dyn",x:72,y:30,label:"Dynamics"},{id:"hub",x:72,y:82,label:"HubSpot"},{id:"pipe",x:72,y:134,label:"Pipedrive"},
      {id:"boond",x:72,y:186,label:"BoondManager"},{id:"sell",x:72,y:238,label:"Sellsy"},
      {id:"sys",x:262,y:134,label:"System APIs",sub:"sys-*-api"},{id:"prc",x:432,y:134,label:"Process API",sub:"prc-sales-api"},
      {id:"exp",x:600,y:134,label:"Experience API"},{id:"sf",x:735,y:134,label:"Salesforce",sub:"group CRM"},
      {id:"err",x:432,y:238,label:"Incident recovery"}
    ],
    edges: [["dyn","sys"],["hub","sys"],["pipe","sys"],["boond","sys"],["sell","sys"],["sys","prc"],["prc","exp"],["exp","sf"],["prc","err","dash"],["err","prc","ret"]],
    steps: [
      {cap:"Five subsidiaries, five different CRMs to bring into the group CRM.", on:["dyn","hub","pipe","boond","sell","sf"], flow:[],
       w:{t:"checks",items:["Dynamics","HubSpot","Pipedrive","BoondManager","Sellsy"]}},
      {cap:"One System API per CRM isolates each source.", on:["dyn","hub","pipe","boond","sell","sys"], flow:[["dyn","sys"],["hub","sys"],["pipe","sys"],["boond","sys"],["sell","sys"]],
       w:{t:"code",lines:["<span class=c>/accounts</span>","  get:     <span class=c># reads the subsidiary's accounts</span>","  post:    <span class=c># creates or updates</span>","<span class=c>/contacts</span>","  get:","<span class=c>/interactions</span>","  get:"]}},
      {cap:"The Process API applies a dynamic mapping, specific to each subsidiary.", on:["sys","prc"], flow:[["sys","prc"]],
       w:{t:"code",lines:["<span class=k>%dw 2.0</span>","<span class=k>var</span> rules = p(<span class=s>\"mapping.\" ++ vars.subsidiary</span>)","---","{","  Name:   payload[rules.name],","  Phone:  payload[rules.phone],","  Subsidiary__c: vars.subsidiary","}"]}},
      {cap:"The Experience API feeds the group's Salesforce CRM.", on:["prc","exp","sf"], flow:[["prc","exp"],["exp","sf"]],
       w:{t:"checks",items:["Accounts","Contacts","Interactions"]}},
      {cap:"Batch and event-driven synchronisation, with incident recovery.", on:["prc","err"], flow:[["prc","err","err"],["err","prc"]],
       w:{t:"tl",labels:["Batch","Event-driven"]}},
      {cap:"Multi-CRM integration tests, with a test book per subsidiary.", on:["dyn","hub","pipe","boond","sell","sys","prc","exp","sf"], flow:[["dyn","sys"],["hub","sys"],["pipe","sys"],["boond","sys"],["sell","sys"],["sys","prc"],["prc","exp"],["exp","sf"]],
       w:{t:"checks",items:["Dynamics test book","HubSpot test book","Pipedrive test book","BoondManager test book","Sellsy test book"]}}
    ]
  },
  details: [
    ["What I did", `<ul>
      <li>Modular integration architecture: <b>System, Process and Experience</b> APIs, shared logic and <b>dynamic mappings per subsidiary</b>.</li>
      <li>Synchronisation of accounts, contacts and interactions <b>in batch and event-driven</b> modes, with error handling and incident recovery.</li>
      <li>Multi-CRM integration tests and a test book per subsidiary.</li>
      <li>Integration standards and technical documentation shared with the group's teams.</li>
      <li>Delivered <b>independently</b> with architect review; the integration is now used as a <b>MuleSoft reference</b> in a 2PACE client deck.</li></ul>`]
  ]
},
{
  slug: "apex-adaltra", tag: "ADALTRA", period: "Mar 2025 — Sep 2025",
  title: "Salesforce integrations in Apex",
  summary: "External API calls from Salesforce and web services exposed to third-party systems, deployed with SFDX.",
  stack: ["Apex","REST","SOAP","OAuth2","SFDX"],
  scene: {
    nodes: [
      {id:"oauth",x:120,y:50,label:"OAuth2 server"},{id:"ext",x:120,y:200,label:"External API"},
      {id:"sf",x:400,y:125,label:"Salesforce",sub:"Apex"},
      {id:"tiers",x:680,y:50,label:"Third-party system"},{id:"log",x:680,y:200,label:"Integration logs"}
    ],
    edges: [["sf","oauth"],["oauth","sf","ret"],["sf","ext"],["ext","sf","ret"],["tiers","sf"],["sf","log","dash"]],
    steps: [
      {cap:"Salesforce obtains an OAuth2 token before calling the external API.", on:["sf","oauth"], flow:[["sf","oauth"],["oauth","sf"]],
       w:{t:"code",lines:["HttpRequest req = <span class=k>new</span> HttpRequest();","req.setEndpoint(<span class=s>'callout:Partner/token'</span>);","req.setMethod(<span class=s>'POST'</span>);","HttpResponse res = <span class=k>new</span> Http().send(req);"]}},
      {cap:"Call to the external API and data mapping into Salesforce.", on:["sf","ext"], flow:[["sf","ext"],["ext","sf"]],
       w:{t:"map",rows:[["external.id","Account.External_Id__c"],["external.name","Account.Name"],["external.status","Account.Status__c"]]}},
      {cap:"REST and SOAP web services expose Salesforce to third-party systems.", on:["tiers","sf"], flow:[["tiers","sf"]],
       w:{t:"code",lines:["<span class=k>@RestResource</span>(urlMapping=<span class=s>'/orders/*'</span>)","<span class=k>global with sharing class</span> OrderService {","  <span class=k>@HttpPost</span>","  <span class=k>global static</span> Id create(OrderDto o) { ... }","}"]}},
      {cap:"Orchestration, error handling and logs to diagnose every call.", on:["sf","log"], flow:[["sf","log"]],
       w:{t:"checks",items:["Call orchestration","Error handling","Integration logs"]}},
      {cap:"Deployment with SFDX, working with the middleware team.", on:["sf"], flow:[],
       w:{t:"code",lines:["$ sf project deploy start --source-dir force-app","<span class=c>Deploying...</span>","<span class=s>Status: Succeeded</span>"]}}
    ]
  },
  details: [
    ["What I did", `<ul>
      <li>Integration-oriented <b>Apex</b> classes: orchestration, error handling, logging.</li>
      <li>External APIs integrated into Salesforce (<b>OAuth2</b>, API key, data mapping).</li>
      <li>Salesforce <b>REST and SOAP</b> web services exposed to external systems.</li>
      <li>Helped define interfaces and integration patterns with the middleware team.</li>
      <li>Resolved integration incidents and deployed with <b>SFDX</b>.</li></ul>`]
  ]
},
{
  slug: "interne-2pace", tag: "2PACE internal", period: "since Apr 2025",
  title: "MuleSoft projects and practice",
  summary: "Whoz, Slack and Salesforce integration, technical mentor to junior consultants and MuleSoft IDP training.",
  stack: ["MuleSoft","DataWeave","Salesforce","Slack","Git"],
  scene: {
    nodes: [
      {id:"whoz",x:100,y:60,label:"Whoz API"},{id:"slackin",x:100,y:190,label:"Slack API"},
      {id:"mule",x:360,y:125,label:"Mule flows",sub:"flows and sub-flows"},
      {id:"sf",x:640,y:60,label:"Salesforce"},{id:"slack",x:640,y:190,label:"Slack"}
    ],
    edges: [["whoz","mule"],["slackin","mule"],["mule","sf"],["mule","slack"]],
    steps: [
      {cap:"Data extracted through the Whoz and Slack APIs.", on:["whoz","slackin","mule"], flow:[["whoz","mule"],["slackin","mule"]],
       w:{t:"checks",items:["Whoz API","Slack API"]}},
      {cap:"Data normalised and enriched in DataWeave.", on:["mule"], flow:[],
       w:{t:"code",lines:["<span class=k>%dw 2.0</span>","<span class=k>output</span> application/json","---","payload map (p) -> {","  email: lower(p.email),","  name:  trim(p.firstName ++ <span class=s>\" \"</span> ++ p.lastName)","}"]}},
      {cap:"Salesforce and Slack connectors push the result.", on:["mule","sf","slack"], flow:[["mule","sf"],["mule","slack"]],
       w:{t:"checks",items:["Salesforce connector","Slack connector"]}},
      {cap:"Testing, debugging and stabilisation, with code under Git.", on:["whoz","slackin","mule","sf","slack"], flow:[["whoz","mule"],["slackin","mule"],["mule","sf"],["mule","slack"]],
       w:{t:"pipe",stages:["git push","tests","deploy"]}}
    ]
  },
  details: [
    ["Whoz, Slack and Salesforce integration (Apr — Aug 2025)", `<ul>
      <li>Data extracted through the Whoz and Slack APIs, transformed in <b>DataWeave</b>.</li>
      <li>Mule flows and sub-flows, Salesforce and Slack connectors.</li>
      <li>Debugging, testing and stabilisation; code under Git with continuous integration practices.</li></ul>`],
    ["MuleSoft practice", `<ul>
      <li><b>Technical mentor</b> to junior consultants: follow-up, code reviews, MUnit upskilling.</li>
      <li><b>MuleSoft IDP training</b>: co-hosted demo and demo API.</li>
      <li>MuleSoft BU knowledge base (Bitbucket CI/CD, Azure DevOps, GitHub Actions) and a "How a MuleSoft project runs" deck.</li>
      <li>Informatica MDM Customer 360 workshop, MuleSoft Lab.</li>
      <li>Support work: migration plan to MuleSoft for an industrial group, Napta interface.</li></ul>`]
  ]
}
],

projects: [
{
  slug: "analyse-ventes-jeux-video", title: "Video game sales analysis", period: "Apr 2024 — May 2024",
  summary: "Analysis and visualisation of a Kaggle dataset to bring out market trends.",
  stack: ["SAP","Python","Pandas","Jupyter"], cover: "videogame-sales-analysis-year-and-top10", frame: "browser",
  slides: [
    ["videogame-sales-analysis-year-and-top10","Sales by year and top 10 best-selling games"],
    ["videogame-sales-analysis-publisher","Global sales by publisher"],
    ["videogame-sales-analysis-genre","Global sales by genre"],
    ["videogame-sales-analysis-genre-and-platform","Sales by genre and platform"],
    ["videogame-sales-analysis-region","Sales by region"]
  ],
  details: [["What I did", `<ul><li>Imported and cleaned the Kaggle dataset (missing values, anomalies).</li><li>Descriptive statistics by platform, genre and publisher.</li><li>Interactive visualisations of trends over time and by region.</li><li>Machine learning models to forecast future sales.</li></ul>`]]
},
{
  slug: "evaluation-risques-cyber", title: "Cyber risk assessment", period: "Apr 2024 — Jun 2024",
  summary: "An application that assesses cyber risk by sector using MITRE ATT&CK techniques and generates reports.",
  stack: ["Python","Pandas","Jupyter","Matplotlib","Seaborn"], cover: "cyber-risk-assessment-home", frame: "browser",
  slides: [
    ["cyber-risk-assessment-home","Application home page"],
    ["cyber-risk-assessment-report","Example of a downloaded report"],
    ["cyber-risk-assessment-report2","Report detail"]
  ],
  details: [["What I did", `<ul><li>Assessment of the cyber risks specific to each business sector.</li><li>Estimates of the potential cost of an attack and attack simulation.</li><li>Detailed reports including MITRE ATT&amp;CK techniques.</li><li>Insurance premium calculator based on the security measures in place.</li><li>Raw data download.</li></ul>`]]
},
{
  slug: "tournoi-league-of-legends", title: "League of Legends tournament platform", period: "Jan 2024 — Apr 2024",
  summary: "A platform to create and run tournaments: sign-ups, matches and rankings.",
  stack: ["Node.js","JavaScript","HTML/CSS","MongoDB"], cover: "capture2-league-of-legends-tournament", frame: "browser",
  slides: [
    ["capture1-league-of-legends-tournament","Tournament sign-up page"],
    ["capture2-league-of-legends-tournament","Sign-up by user type"],
    ["capture3-league-of-legends-tournament","User profile"]
  ],
  details: [["What I did", `<ul><li>Tournament creation: name, date, number of teams.</li><li>Team registration.</li><li>Match scheduling with live score updates.</li><li>Rankings based on performance.</li><li>Node.js back end with data in MongoDB.</li></ul>`]]
},
{
  slug: "application-meteo", title: "Weather app for extreme events", period: "Sep 2023 — Jan 2024",
  summary: "A mobile app with forecasts and alerts for storms, floods, heatwaves and earthquakes.",
  stack: ["Flutter","Dart","Firebase","Weather API"], cover: "weather-app-home", frame: "phone",
  slides: [
    ["weather-app-home","Home"],["weather-app-forecast","Forecast"],["weather-app-alerts","Alerts"],
    ["weather-app-earthquake","Earthquakes"],["weather-app-settings","Settings"]
  ],
  details: [["What I did", `<ul><li>Real-time forecasts for extreme events.</li><li>Alerts and push notifications through Firebase.</li><li>Choice of which event types to follow.</li><li>Integration of weather APIs.</li></ul>`]]
},
{
  slug: "kourte", title: "Kourte, route tracking", period: "Jan 2022 — Jun 2022",
  summary: "An Android app that tracks and records journeys, with a companion website.",
  stack: ["Java","Android Studio","XML"], cover: "kourte-app-home", frame: "phone",
  slides: [
    ["kourte-app-home","Home"],["kourte-app-start-tracking","Start tracking"],["kourte-app-download","Download a route"],
    ["kourte-app-history","Journey history"],["kourte-app-favorites","Favourite journeys"],["kourte-app-delete","Delete a journey"],
    ["kourte-app-registration","Registration form","browser"]
  ],
  details: [["What I did", `<ul><li>Precise tracking: address, time, date, road type, distance and duration.</li><li>History of the last 5 routes in the app.</li><li>Uses tailored to fragile goods, people with reduced mobility and children.</li><li>Companion website to browse all past routes.</li></ul>`]]
},
{
  slug: "alignement-sequences", title: "Sequence alignment in bioinformatics", period: "Jan 2021 — Jun 2021",
  summary: "A tool for global, multiple and local alignment of biological sequences.",
  stack: ["Python","R","Java","SQL","HTML/CSS"], cover: "sequence-alignment-home", frame: "browser",
  slides: [
    ["sequence-alignment-home","Interface home page"],
    ["sequence-alignment-global-alignment","Global alignment"],
    ["sequence-alignment-global-alignment2","Global alignment example"],
    ["sequence-alignment-multiple-alignment","Multiple alignment"],
    ["sequence-alignment-multiple-alignment3","Multiple alignment example"]
  ],
  details: [["What I did", `<ul><li>Needleman-Wunsch (global) and Smith-Waterman (local) algorithms.</li><li>Multiple sequence alignment.</li><li>Bayesian networks to model sequential data.</li><li>Input and visualisation interface, SQL database of sequences.</li></ul>`]]
}
],

articles: [
  { title: "MuleSoft Intelligent Document Processing (IDP) : la solution parfaite pour automatiser et optimiser la gestion des documents",
    source: "2PACE blog, in French", date: "Aug 2025", url: "https://www.2pace.fr/mulesoft-idp-la-solution-pour-optimiser-la-gestion-de-documents/",
    summary: "How MuleSoft IDP combines AI, OCR and language processing to extract data from invoices or contracts and send it to an ERP or CRM, with use cases in finance, insurance, healthcare and the public sector." },
  { title: "Guide complet des certifications Salesforce : laquelle choisir et comment l'obtenir ?",
    source: "2PACE Academy, in French", date: "Apr 2025", url: "https://academy.2pace.fr/blog/certifications-salesforce-laquelle-choisir-comment-lobtenir/",
    summary: "The main Salesforce certifications, from Administrator to Architect: who they are for, how to prepare and what they cost." }
],

certGroups: ["Architecture","MuleSoft","Platform","AI and Data","Industries","Informatica"],
certs: [
  ["Application Architect","application-architect","Sep 2025","Architecture"],
  ["System Architect","system-architect","Jan 2026","Architecture"],
  ["Platform Integration Architect","integration-architect","Jan 2026","Architecture"],
  ["Platform Data Architect","data-architect","Sep 2025","Architecture"],
  ["Sharing and Visibility Architect","sharing-visibility-architect","Jul 2025","Architecture"],
  ["Identity and Access Management Architect","iam-architect","Dec 2025","Architecture"],
  ["Development Lifecycle and Deployment Architect","dev-lifecycle-architect","Jan 2026","Architecture"],
  ["MuleSoft Developer II","mulesoft-developer-2","Mar 2026","MuleSoft"],
  ["MuleSoft Hyperautomation Developer","mulesoft-hyperautomation","May 2026","MuleSoft"],
  ["MuleSoft Developer","mulesoft-developer","Mar 2025","MuleSoft"],
  ["Platform Developer II","platform-developer-2","Jun 2025","Platform"],
  ["Platform Developer","platform-developer","Apr 2025","Platform"],
  ["Platform App Builder","platform-app-builder","Jun 2025","Platform"],
  ["Platform Administrator","platform-administrator","Mar 2025","Platform"],
  ["Agentforce Specialist","agentforce-specialist","Feb 2025","AI and Data"],
  ["Data 360 Consultant","data-360-consultant","Mar 2025","AI and Data"],
  ["Agentforce Financial Services (accreditation)","agentforce-financial-services","Sep 2025","AI and Data"],
  ["AI Associate","ai-associate","Feb 2025","AI and Data","retired by Salesforce"],
  ["OmniStudio Consultant","omnistudio-consultant","May 2025","Industries"],
  ["OmniStudio Developer","omnistudio-developer","May 2025","Industries"],
  ["CDGC Foundation","informatica-cdgc","Nov 2026","Informatica"],
  ["IDMC Foundation","informatica-idmc","Oct 2026","Informatica"],
  ["MDM SaaS Foundation","informatica-mdm-saas","Oct 2026","Informatica"],
  ["Data Engineering Foundation","@infa","Oct 2026","Informatica"],
  ["Cloud Data Integration for PowerCenter Developers Foundation","@infa","Dec 2026","Informatica","","CDI for PowerCenter"]
]
};
