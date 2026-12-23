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
    ["MuleSoft Anypoint Platform","brand:mulesoft"], ["API-led (System, Process, Experience)","tabler:stack-2"], ["RAML","logos:raml"], ["DataWeave","tabler:transform"],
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
    ["Android Studio","logos:android-icon"], ["Visual Studio Code","logos:visual-studio-code"], ["Anypoint Studio","brand:mulesoft"], ["GitLab","logos:gitlab"], ["GitHub","logos:github-icon"] ]}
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
  story: {"actors":[{"id":"dev","x":95,"y":100,"logo":"tabler:code","name":"Developer","role":"changes the code"},{"id":"bb","x":95,"y":285,"logo":"logos:bitbucket","name":"Bitbucket","role":"tests and deploys"},{"id":"any","x":400,"y":190,"logo":"brand:mulesoft","name":"CloudHub 2.0","role":"hosts the MuleSoft APIs","hub":true},{"id":"apps","x":705,"y":105,"logo":"tabler:building-factory-2","name":"Applications","role":"use the APIs"},{"id":"entra","x":705,"y":265,"logo":"logos:microsoft-icon","name":"Entra ID","small":true},{"id":"okta","x":705,"y":340,"logo":"logos:okta-icon","name":"Okta","small":true}],"links":[["dev","bb"],["bb","any"],["any","apps"],["entra","any","dash"],["okta","any","dash"]],"steps":[{"cap":"I first reviewed the whole existing MuleSoft platform, in French and in English.","tech":"Maturity audit, maturity gap","on":["any","apps"],"lit":[["any","apps"]],"panel":{"t":"list","at":300,"gap":380,"items":[["tabler:map-2","Flows"],["tabler:server","Environments"],["tabler:heartbeat","Operations"],["tabler:shield-check","Governance"],["tabler:chart-bar","Maturity gaps"]]}},{"cap":"Every code change goes into an automated Bitbucket chain, which I built from scratch.","tech":"Bitbucket CI/CD pipeline","on":["dev","bb"],"moves":[{"path":["dev","bb"],"tok":{"ic":"tabler:git-commit","t":"Change"},"n":2,"gap":1300,"hop":800}],"panel":{"t":"steps","at":900,"gap":550,"items":[["tabler:hammer","Build"],["tabler:test-pipe","Test"],["tabler:cloud-upload","Deploy"]]}},{"cap":"Automated tests check every API before it goes live. I delegated part of them to a junior consultant, whom I followed.","tech":"MUnit tests in the pipelines, published reports","on":["dev","bb","any"],"moves":[{"path":["dev","bb","any"],"tok":{"ic":"tabler:git-commit","t":"Change"},"morph":{"ic":"tabler:list-check","t":"Tested"},"n":2,"gap":1300,"hop":700}],"badges":{"bb":[900,"tests OK","ok"]}},{"cap":"The tested version is deployed to CloudHub 2.0. A documented procedure allows rolling back to the previous version.","tech":"CloudHub 2.0 deployment, rollback procedure","on":["bb","any","apps"],"moves":[{"path":["bb","any","apps"],"tok":{"ic":"tabler:rocket","t":"New version"},"hop":800,"at":200}],"badges":{"any":[2200,"rollback ready"]},"toast":[2000,"In production"]},{"cap":"The APIs are protected by access rules, and teams sign in to Anypoint with their company account.","tech":"API security policies, SSO with Entra ID and Okta","on":["entra","okta","any","apps"],"moves":[{"paths":[["entra","any"],["okta","any"]],"tok":{"ic":"tabler:login","t":"SSO sign-in"},"gap":700,"hop":900},{"path":["apps","any"],"tok":{"ic":"tabler:lock","t":"Protected call"},"at":1500,"hop":900}],"badges":{"any":[1200,"secured","ok"]}},{"cap":"Guides let the client's team take over.","tech":"Adoption guides, CloudHub 2.0 migration plan","on":["dev","bb","any","apps"],"lit":[["dev","bb"],["bb","any"],["any","apps"]],"panel":{"t":"list","at":250,"gap":450,"items":[["tabler:book","CI/CD and rollback guide"],["tabler:book","MUnit guide"],["tabler:book","Anypoint SSO guide"],["tabler:book","CloudHub 2.0 migration plan"]]}}]},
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
  slug: "efactu-diagnostic", tag: "Medical diagnostics", period: "Jul 2026 — present",
  title: "E-invoicing and IS evolution",
  summary: "French and German e-invoices validated against the official schematrons, and a move from batch to event-driven.",
  stack: ["MuleSoft","Factur-X","UBL","CII","Sage X3","Dynamics"],
  story: {"actors":[{"id":"sage","x":95,"y":105,"logo":"si:sage","name":"Sage X3","role":"the ERP that issues invoices"},{"id":"dyn","x":95,"y":315,"logo":"logos:microsoft-icon","name":"Dynamics","role":"the CRM"},{"id":"mule","x":295,"y":210,"logo":"brand:mulesoft","name":"MuleSoft","role":"translates the invoices","hub":true},{"id":"fr","x":520,"y":90,"logo":"brand:fr","name":"France","small":true},{"id":"de","x":520,"y":330,"logo":"brand:de","name":"Germany","small":true},{"id":"val","x":722,"y":210,"logo":"tabler:shield-check","name":"Check","role":"official rules"}],"links":[["sage","mule"],["dyn","mule"],["mule","fr"],["mule","de"],["fr","val"],["de","val"]],"steps":[{"cap":"An invoice leaves the Sage X3 ERP. MuleSoft translates it: each piece of data finds its slot in the official format.","tech":"Factur-X, UBL and CII mapping","on":["sage","mule"],"moves":[{"path":["sage","mule"],"tok":{"ic":"tabler:file-invoice","t":"Invoice"},"at":150,"hop":900}],"panel":{"t":"list","at":800,"gap":380,"items":[["tabler:file-text","Invoice no. → BT-1"],["tabler:calendar-event","Date → BT-2"],["tabler:cash","Currency → BT-5"],["tabler:building","Seller → BG-4"]]}},{"cap":"Two countries, two formats: MuleSoft produces the invoice expected in France and the one expected in Germany.","tech":"E-invoices for France and Germany","on":["sage","mule","fr","de"],"moves":[{"paths":[["sage","mule","fr"],["sage","mule","de"]],"tok":{"ic":"tabler:file-invoice","t":"Invoice"},"morph":[{"ic":"brand:fr","t":"FR invoice"},{"ic":"brand:de","t":"DE invoice"}],"gap":900,"hop":750}]},{"cap":"Before anything is sent, each invoice is checked against the official rules of its country.","tech":"Validation with the official schematrons","on":["fr","de","val"],"moves":[{"paths":[["fr","val"],["de","val"]],"tok":[{"ic":"brand:fr","t":"FR invoice"},{"ic":"brand:de","t":"DE invoice"}],"gap":700,"hop":900,"at":200}],"toast":[2300,"Invoices compliant"]},{"cap":"Dynamics and Sage X3 currently exchange data in batches. I studied the move to real time, with mechanisms that withstand failures.","tech":"Batch to event-driven study, resilience patterns","on":["dyn","mule","sage"],"moves":[{"path":["dyn","mule","sage"],"tok":{"ic":"tabler:bolt","t":"Update"},"n":3,"gap":950,"hop":480}],"panel":{"t":"vs","rows":[["In batches",[8,42,76],"tabler:clock"],["In real time",[5,13,21,29,37,45,53,61,69,77,85,93],"tabler:bolt"]]}},{"cap":"Before the Sage X3 upgrade, a test plan checks that every flow still works.","tech":"Regression plan before the Sage X3 upgrade","on":["sage","mule"],"lit":[["sage","mule"]],"badges":{"sage":[300,"upgrade"]},"panel":{"t":"list","at":500,"gap":500,"items":[["tabler:list-check","Impacted flows listed"],["tabler:checklist","Test scenarios per flow"],["tabler:shield-check","Sign-off before the upgrade"]]}}]},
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
  story: {"actors":[{"id":"fact","x":100,"y":200,"logo":"tabler:file-invoice","name":"Invoicing","role":"the software that issues invoices"},{"id":"mule","x":390,"y":200,"logo":"brand:mulesoft","name":"MuleSoft","role":"converts and carries","hub":true},{"id":"edi","x":700,"y":105,"logo":"tabler:send","name":"Edicom","role":"e-invoicing platform"},{"id":"sp","x":700,"y":300,"logo":"logos:microsoft-icon","name":"SharePoint","role":"the document space"},{"id":"run","x":100,"y":370,"logo":"tabler:users","name":"Run team","role":"monitors the flows","small":true}],"links":[["fact","mule"],["mule","edi"],["mule","sp"],["mule","run","dash"]],"steps":[{"cap":"Before writing any code, every piece of invoice data is matched to the official format. Anything missing is recorded in a report.","tech":"Technical design, Factur-X / UBL mapping","on":["fact","mule"],"moves":[{"path":["fact","mule"],"tok":{"ic":"tabler:file-invoice","t":"Invoice"},"at":150,"hop":900}],"panel":{"t":"list","at":700,"gap":420,"items":[["tabler:file-text","Invoice number"],["tabler:calendar-event","Issue date"],["tabler:receipt","Total incl. VAT"],["tabler:alert-triangle","Gaps recorded"]]}},{"cap":"An invoice is issued: MuleSoft converts it to the official e-invoice format and sends it to Edicom.","tech":"Factur-X (PDF + XML), outbound flow","on":["fact","mule","edi"],"moves":[{"path":["fact","mule","edi"],"tok":{"ic":"tabler:file-invoice","t":"Invoice"},"morph":{"ic":"tabler:file-certificate","t":"Factur-X"},"n":2,"gap":1250,"hop":700}],"toast":[2700,"Invoice sent to Edicom"]},{"cap":"The other way round, incoming invoices arrive from Edicom and are filed automatically in SharePoint.","tech":"Inbound flow, in production","on":["edi","mule","sp"],"moves":[{"path":["edi","mule","sp"],"tok":{"ic":"tabler:file-invoice","t":"Incoming invoice"},"morph":{"ic":"tabler:folder-check","t":"Filed"},"n":2,"gap":1250,"hop":700}],"toast":[2700,"Filed in SharePoint"]},{"cap":"Every change goes through an automated chain: built, tested, then deployed.","tech":"CI/CD pipelines for the SharePoint and Edicom flows","on":["mule","edi","sp"],"lit":[["mule","edi"],["mule","sp"]],"panel":{"t":"steps","at":250,"gap":600,"items":[["tabler:hammer","Build"],["tabler:list-check","Test"],["tabler:cloud-upload","Deploy"],["tabler:rocket","In production"]]},"toast":[2600,"Flows in production"]},{"cap":"Once the flows were live, I documented them and handed them over to the team that monitors them day to day.","tech":"Handover to the run team","on":["mule","run","edi","sp"],"lit":[["mule","edi"],["mule","sp"]],"moves":[{"path":["mule","run"],"tok":{"ic":"tabler:book","t":"Documentation"},"at":300,"hop":1100}],"toast":[1700,"Flows handed to the run team"]}]},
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
  story: {"actors":[{"id":"old","x":105,"y":190,"logo":"tabler:server","name":"Current flows","role":"Payroll and NetCash"},{"id":"mule","x":400,"y":190,"logo":"brand:mulesoft","name":"MuleSoft","role":"the future flows","hub":true},{"id":"client","x":700,"y":110,"logo":"tabler:users","name":"Client","role":"its teams"},{"id":"azure","x":700,"y":290,"logo":"logos:azure-icon","name":"Azure DevOps","role":"the code repositories"}],"links":[["old","mule","dash"],["mule","client"],["mule","azure"]],"steps":[{"cap":"The Payroll and NetCash flows need to be migrated. I first listed and costed every flow.","tech":"Migration file and estimate","on":["old","mule"],"moves":[{"path":["old","mule"],"tok":[{"ic":"tabler:report-money","t":"Payroll flow"},{"ic":"tabler:cash","t":"NetCash flow"}],"n":2,"gap":1000,"hop":900}],"panel":{"t":"list","at":1400,"gap":450,"items":[["tabler:file-spreadsheet","Flow inventory"],["tabler:cash","Estimate"],["tabler:file-text","Migration file"]]}},{"cap":"The technical design, describing how each flow will work in MuleSoft, was presented to the client.","tech":"Technical design","on":["mule","client"],"moves":[{"path":["mule","client"],"tok":{"ic":"tabler:presentation","t":"Technical design"},"at":300,"hop":1100}],"toast":[1800,"Design presented to the client"]},{"cap":"The build is being prepared with the client's teams: a weekly meeting and code repositories on Azure DevOps.","tech":"Build preparation, Azure DevOps repositories","on":["mule","client","azure"],"lit":[["mule","client"]],"moves":[{"path":["mule","azure"],"tok":{"ic":"tabler:git-branch","t":"Repositories"},"at":300,"hop":1000}],"badges":{"client":[500,"weekly sync"]}}]},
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
  story: {"actors":[{"id":"dyn","x":105,"y":60,"logo":"logos:microsoft-icon","name":"Dynamics","small":true},{"id":"hub","x":105,"y":135,"logo":"logos:hubspot","name":"HubSpot","small":true},{"id":"pipe","x":105,"y":210,"logo":"brand:pipedrive","name":"Pipedrive","small":true},{"id":"boond","x":105,"y":285,"logo":"tabler:building","name":"BoondManager","small":true},{"id":"sell","x":105,"y":360,"logo":"tabler:building-skyscraper","name":"Sellsy","small":true},{"id":"mule","x":380,"y":210,"logo":"brand:mulesoft","name":"MuleSoft","role":"puts everything in one format","hub":true},{"id":"sf","x":715,"y":210,"logo":"logos:salesforce","name":"Salesforce","role":"the group CRM"}],"links":[["dyn","mule"],["hub","mule"],["pipe","mule"],["boond","mule"],["sell","mule"],["mule","sf"]],"steps":[{"cap":"The group has five subsidiaries, each with its own customer tool. The group itself works in Salesforce.","tech":"5 subsidiary CRMs, 1 group CRM","on":["dyn","hub","pipe","boond","sell","sf"],"badges":{"dyn":[300,"1"],"hub":[550,"2"],"pipe":[800,"3"],"boond":[1050,"4"],"sell":[1300,"5"]},"toast":[1900,"5 tools to connect to the group CRM"]},{"cap":"Each tool describes a customer its own way. MuleSoft collects each subsidiary's records and puts them all in the group format.","tech":"One System API per CRM, dynamic mapping per subsidiary (DataWeave)","on":["dyn","hub","pipe","boond","sell","mule","sf"],"moves":[{"paths":[["dyn","mule","sf"],["hub","mule","sf"],["pipe","mule","sf"],["boond","mule","sf"],["sell","mule","sf"]],"tok":[{"ic":"logos:microsoft-icon","t":"Dynamics record"},{"ic":"logos:hubspot","t":"HubSpot record"},{"ic":"brand:pipedrive","t":"Pipedrive record"},{"ic":"tabler:building","t":"Boond record"},{"ic":"tabler:building-skyscraper","t":"Sellsy record"}],"morph":{"ic":"logos:salesforce","t":"Group format"},"gap":470,"hop":640}],"toast":[3000,"One format for all 5 subsidiaries"]},{"cap":"Accounts, contacts and customer interactions arrive in the group CRM.","tech":"Accounts, contacts and interactions sync","on":["hub","pipe","dyn","mule","sf"],"moves":[{"paths":[["hub","mule","sf"],["pipe","mule","sf"],["dyn","mule","sf"]],"tok":[{"ic":"tabler:building","t":"Account"},{"ic":"tabler:user-check","t":"Contact"},{"ic":"tabler:messages","t":"Interaction"}],"gap":650,"hop":720}],"badges":{"sf":[2900,"up to date","ok"]}},{"cap":"Data comes up overnight in batches, or in real time as soon as a record changes.","tech":"Batch and event-driven sync","on":["hub","mule","sf"],"moves":[{"path":["hub","mule","sf"],"tok":{"ic":"tabler:bolt","t":"Change"},"n":3,"gap":950,"hop":480}],"panel":{"t":"vs","rows":[["Overnight, in batches",[8,42,76],"tabler:moon"],["In real time",[5,13,21,29,37,45,53,61,69,77,85,93],"tabler:bolt"]]}},{"cap":"If a send fails, it is not lost: it is set aside and replayed.","tech":"Error handling and incident recovery","on":["pipe","mule","sf"],"moves":[{"path":["pipe","mule","sf"],"tok":{"ic":"tabler:user-check","t":"Contact"},"fail":{"hop":1,"t":"Send failed","w":"Retry"},"at":150,"hop":700}],"toast":[2900,"Send recovered"]},{"cap":"Each subsidiary was tested with its own test book. Integration delivered on my own.","tech":"Multi-CRM integration tests, 2PACE MuleSoft reference","on":["dyn","hub","pipe","boond","sell","mule","sf"],"lit":[["dyn","mule"],["hub","mule"],["pipe","mule"],["boond","mule"],["sell","mule"],["mule","sf"]],"badges":{"dyn":[300,"✓","ok"],"hub":[600,"✓","ok"],"pipe":[900,"✓","ok"],"boond":[1200,"✓","ok"],"sell":[1500,"✓","ok"]},"toast":[2200,"5 subsidiaries tested"]}]},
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
  story: {"actors":[{"id":"ext","x":105,"y":95,"logo":"tabler:world","name":"External APIs","role":"other vendors' services"},{"id":"sf","x":400,"y":225,"logo":"logos:salesforce","name":"Salesforce","role":"Apex code","hub":true},{"id":"sys","x":700,"y":95,"logo":"tabler:server","name":"Third-party systems","role":"call Salesforce"},{"id":"mw","x":105,"y":355,"logo":"tabler:plug-connected","name":"Middleware team","small":true},{"id":"sfdx","x":700,"y":355,"logo":"tabler:terminal-2","name":"SFDX","small":true}],"links":[["sf","ext"],["sys","sf"],["mw","sf","dash"],["sf","sfdx","dash"]],"steps":[{"cap":"Salesforce fetches data from outside services over a secure connection, then stores it in its own fields.","tech":"Apex callouts, OAuth2 and API key, data mapping","on":["sf","ext"],"moves":[{"path":["sf","ext","sf"],"tok":{"ic":"tabler:key","t":"Request"},"morph":{"ic":"tabler:database","t":"Data"},"n":2,"gap":1500,"hop":800}]},{"cap":"The other way round, Salesforce offers services that third-party systems can call.","tech":"Exposed REST and SOAP web services","on":["sys","sf"],"moves":[{"path":["sys","sf","sys"],"tok":{"ic":"tabler:api","t":"Call"},"morph":{"ic":"tabler:check","t":"Response"},"n":2,"gap":1500,"hop":800}]},{"cap":"When a call fails, the error is handled and logged so it can be fixed.","tech":"Error handling, logs, incident resolution","on":["sf","ext"],"moves":[{"path":["sf","ext"],"tok":{"ic":"tabler:key","t":"Request"},"fail":{"hop":0,"t":"Error","w":"Error logged","stop":true,"wait":1300},"at":200,"hop":900}],"toast":[2600,"Incident analysed"]},{"cap":"Interfaces are defined with the middleware team, then the code is deployed with SFDX.","tech":"Interface definition, SFDX deployments","on":["mw","sf","sfdx"],"moves":[{"path":["mw","sf"],"tok":{"ic":"tabler:file-text","t":"Interface"},"at":200,"hop":900},{"path":["sf","sfdx"],"tok":{"ic":"tabler:code","t":"Apex code"},"at":1500,"hop":900}],"toast":[2700,"Deployed"]}]},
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
  story: {"actors":[{"id":"whoz","x":100,"y":110,"logo":"tabler:users","name":"Whoz","role":"consultant staffing"},{"id":"slack","x":100,"y":290,"logo":"logos:slack-icon","name":"Slack","role":"messaging"},{"id":"mule","x":395,"y":200,"logo":"brand:mulesoft","name":"MuleSoft","role":"transforms the data","hub":true},{"id":"sf","x":712,"y":200,"logo":"logos:salesforce","name":"Salesforce","role":"the CRM"},{"id":"team","x":560,"y":370,"logo":"tabler:school","name":"Junior consultants","small":true}],"links":[["whoz","mule"],["slack","mule"],["mule","sf"],["mule","team","dash"]],"steps":[{"cap":"Internal project: MuleSoft collects data from Whoz and Slack, transforms it and sends it to Salesforce.","tech":"Whoz and Slack APIs, DataWeave, Salesforce and Slack connectors","on":["whoz","slack","mule","sf"],"moves":[{"paths":[["whoz","mule","sf"],["slack","mule","sf"]],"tok":[{"ic":"tabler:users","t":"Whoz data"},{"ic":"logos:slack-icon","t":"Slack data"}],"morph":{"ic":"logos:salesforce","t":"Salesforce format"},"gap":1000,"hop":750}]},{"cap":"The code is versioned in Git, tested and stabilised.","tech":"Git, continuous integration, debugging","on":["mule","sf"],"lit":[["mule","sf"]],"panel":{"t":"steps","at":300,"gap":650,"items":[["tabler:git-branch","Version"],["tabler:test-pipe","Test"],["tabler:check","Stabilise"]]}},{"cap":"I am the technical lead for junior consultants: follow-up, code review and MUnit upskilling.","tech":"Technical lead, code review, MUnit","on":["mule","team"],"moves":[{"path":["mule","team"],"tok":[{"ic":"tabler:code","t":"Code review"},{"ic":"tabler:test-pipe","t":"MUnit"}],"n":2,"gap":1400,"hop":900}]},{"cap":"I co-ran the MuleSoft IDP training and contributed to the MuleSoft unit's knowledge base.","tech":"IDP training, CI/CD documentation, MuleSoft project walkthrough","on":["mule","team"],"panel":{"t":"list","at":300,"gap":500,"items":[["tabler:presentation","MuleSoft IDP training"],["tabler:book","CI/CD knowledge base"],["tabler:file-text","MuleSoft project walkthrough"]]},"moves":[{"path":["mule","team"],"tok":{"ic":"tabler:presentation","t":"IDP training"},"at":200,"hop":1000}]}]},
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
Object.assign(window.DATA_EN, { examples: [{"pick": "a customer record", "src": ["logos:hubspot", "HubSpot", "a subsidiary's tool"], "dst": ["logos:salesforce", "Salesforce", "the group's tool"], "a": ["tabler:address-book", "Customer"], "b": ["tabler:address-book", "Customer"], "say": "A customer record goes from HubSpot to Salesforce.", "m": "multi-crm"}, {"pick": "an invoice to send", "src": ["si:sage", "Sage X3", "the business software"], "dst": ["tabler:file-certificate", "E-invoice", "in the official format"], "a": ["tabler:file-invoice", "Invoice"], "b": ["tabler:file-certificate", "Compliant invoice"], "say": "A Sage X3 invoice moves to the official format.", "m": "efactu-diagnostic"}, {"pick": "an incoming invoice", "src": ["tabler:send", "Edicom", "the invoice platform"], "dst": ["logos:microsoft-icon", "SharePoint", "the document space"], "a": ["tabler:file-invoice", "Invoice"], "b": ["tabler:folder-check", "Filed invoice"], "say": "An incoming invoice files itself in SharePoint.", "m": "efactu-btp"}], hub: ["MuleSoft", "translates and carries"], mainTools: [["brand:mulesoft", "MuleSoft"], ["logos:salesforce", "Salesforce"], ["img:agentforce.png", "Agentforce"], ["img:informatica.png", "Informatica"], ["logos:postman-icon", "Postman"], ["logos:bitbucket", "Bitbucket"], ["logos:azure-icon", "Azure DevOps"], ["logos:git-icon", "Git"]] });
Object.assign(window.DATA_EN.ui, {"det": "Details", "voir": "See this engagement", "more": "Engagement details", "since": "since", "now": "present", "prev": "Previous", "next": "Next"});
Object.assign(window.DATA_EN.ui.html, {"nav4": "Projects", "lead": "I plug a company's software together, so that information reaches the right place in the right format. I am a consultant at 2PACE, in Paris.", "cta1": "Email me", "hint": "Grab the gold plug and connect it to another tool.", "h-missions": "Engagements", "p-certs": "20 Salesforce and MuleSoft, 5 Informatica. The Salesforce ones can be verified on <a href=\"https://www.salesforce.com/trailblazer/mjav72jtfdceb8t0uc\" target=\"_blank\" rel=\"noopener\">my Trailblazer profile</a>.", "ranger": "<b>Double Star Ranger</b> on Trailhead, with 252 badges, 131,575 points and 10 superbadges.", "fde": "<b>FDE Ready Agentforce</b>, Salesforce programme completed in 2026: three levels, a two-day workshop and a final assignment.", "legend": "<b>Agentblazer Legend 2026</b>, the highest level of the Agentblazer programme.", "h-contact": "What shall we connect?", "foot1": "Mehdi Hamiche, Paris, 2026"});
Object.assign(window.DATA_EN.ui.html, {"lead": "I connect a company's software. What people type into one tool turns up in the other on its own, with no copy and paste.", "try": "Send through", "intro": "<p>I am a consultant at 2PACE, in&nbsp;Paris. I take a project from start to finish: understanding the need, building the exchanges between tools, testing them and putting them into service.</p><p>Before MuleSoft, I developed on Salesforce. I hold a MIAGE master's degree, halfway between computer science and management.</p>", "alltools": "Every tool I use", "p-parcours": "<i class=\"k today\"></i>Today <i class=\"k work\"></i>Work <i class=\"k study\"></i>Studies"});
Object.assign(window.DATA_EN, { rows: {"audit-industrialisation": {"big": "Tested, automatic releases.", "tok": "tabler:git-commit", "n": [["a", "logos:bitbucket", "The code", 17, 46, 30, "b"], ["b", "tabler:list-check", "The tests", 50, 46, 30, "b"], ["c", "brand:mulesoft", "Live", 83, 46, 30, "b"]], "l": [["a", "b"], ["b", "c"]]}, "efactu-diagnostic": {"big": "A compliant invoice, in France and in Germany.", "tok": "tabler:file-invoice", "n": [["a", "si:sage", "Sage X3", 17, 47, 30, "b"], ["m", "brand:mulesoft", "MuleSoft", 48, 47, 32, "b"], ["f", "brand:fr", "France", 76, 26, 24, "r"], ["d", "brand:de", "Germany", 76, 72, 24, "r"]], "l": [["a", "m"], ["m", "f"], ["m", "d"]]}, "efactu-btp": {"big": "Invoices that file themselves.", "tok": "tabler:file-invoice", "n": [["a", "tabler:send", "Edicom", 17, 46, 30, "b"], ["m", "brand:mulesoft", "MuleSoft", 50, 46, 32, "b"], ["c", "logos:microsoft-icon", "SharePoint", 83, 46, 30, "b"]], "l": [["a", "m"], ["m", "c"]]}, "paie-netcash": {"big": "Listing everything before migrating payroll.", "tok": "tabler:file-text", "n": [["a", "tabler:report-money", "Payroll", 24, 26, 24, "l"], ["b", "tabler:cash", "NetCash", 24, 72, 24, "l"], ["m", "tabler:clipboard-check", "Inventory and estimate", 52, 47, 30, "b"], ["c", "tabler:file-text", "Technical design", 83, 47, 30, "b"]], "l": [["a", "m"], ["b", "m"], ["m", "c"]]}, "multi-crm": {"big": "Five subsidiaries, five tools, one Salesforce.", "tok": "tabler:address-book", "n": [["a", "logos:microsoft-icon", "Dynamics", 23, 12, 15, "l"], ["b", "logos:hubspot", "HubSpot", 23, 31, 15, "l"], ["c", "brand:pipedrive", "Pipedrive", 23, 50, 15, "l"], ["d", "tabler:building", "Boond", 23, 69, 15, "l"], ["e", "tabler:building-skyscraper", "Sellsy", 23, 88, 15, "l"], ["m", "brand:mulesoft", "MuleSoft", 53, 47, 32, "b"], ["s", "logos:salesforce", "Salesforce", 83, 47, 32, "b"]], "l": [["a", "m"], ["b", "m"], ["c", "m"], ["d", "m"], ["e", "m"], ["m", "s"]]}, "apex-adaltra": {"big": "Salesforce, open to the outside.", "tok": "tabler:database", "n": [["a", "tabler:world", "External APIs", 17, 46, 28, "b"], ["s", "logos:salesforce", "Salesforce", 50, 46, 34, "b"], ["c", "tabler:server", "Other systems", 83, 46, 28, "b"]], "l": [["a", "s"], ["c", "s"]]}, "interne-2pace": {"big": "Whoz and Slack, linked to Salesforce.", "tok": "tabler:database", "n": [["a", "tabler:users", "Whoz", 24, 26, 24, "l"], ["b", "logos:slack-icon", "Slack", 24, 72, 24, "l"], ["m", "brand:mulesoft", "MuleSoft", 52, 47, 32, "b"], ["s", "logos:salesforce", "Salesforce", 83, 47, 32, "b"]], "l": [["a", "m"], ["b", "m"], ["m", "s"]]}} });
Object.assign(window.DATA_EN.ui.html, {"lead": "I connect a company's software.", "other": "Another example", "h-contact": "Contact"});
