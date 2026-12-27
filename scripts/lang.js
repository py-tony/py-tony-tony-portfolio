/* Med Repair: French / English switcher.
   Add before </body>:  <script src="/lang.js"></script>            */
(function () {
  // [English text on the page, French]
  var T = [
  ["Med Repair | Medical Equipment Services in Kolwezi & Lubumbashi | Biomedical Repair DRC","Med Repair | Réparation d’équipements médicaux à Kolwezi et Lubumbashi, RDC"],
  ["Home","Accueil"],["Services","Services"],["Maintenance Plans","Forfaits de maintenance"],["Work","Réalisations"],["Work Gallery","Réalisations"],["Contact Support","Contact"],
  ["Med Repair: Technical Excellence","Med Repair : l’excellence technique"],["Technical Excellence","L’excellence technique"],["Med Repair:","Med Repair :"],
  ["\"Let us take care of your equipment, so you can focus on your patients.\"","« Confiez-nous vos équipements et concentrez-vous sur vos patients. »"],
  ["View Maintenance Packages","Voir nos forfaits"],["Call +243 979 255 850","Appeler le +243 979 255 850"],
  ["Medical Equipment Services in Kolwezi & Lubumbashi","Services pour équipements médicaux à Kolwezi et Lubumbashi"],
  ["delivers professional biomedical repair and preventive maintenance services to hospitals, clinics, and laboratories across Kolwezi and Lubumbashi. We help healthcare facilities reduce downtime, extend equipment lifespan, and ensure reliable patient care.","assure la réparation biomédicale et la maintenance préventive pour les hôpitaux, cliniques et laboratoires de Kolwezi et Lubumbashi. Nous aidons les établissements de santé à réduire les pannes, à prolonger la durée de vie des équipements et à garantir des soins fiables."],
  ["Biomedical Repair Services in Kolwezi","Réparation biomédicale à Kolwezi"],
  ["We support healthcare institutions in Kolwezi with expert diagnosis, corrective repair, preventive maintenance, installation, and calibration support. From patient monitors and ICU equipment to laboratory systems and sterilization units, Med Repair ensures your critical devices operate safely and efficiently.","À Kolwezi, nous accompagnons les établissements de santé : diagnostic, réparation, maintenance préventive, installation et aide à l’étalonnage. Des moniteurs de patients et équipements de soins intensifs aux appareils de laboratoire et stérilisateurs, Med Repair veille au fonctionnement sûr et efficace de vos appareils essentiels."],
  ["Medical Equipment Maintenance in Lubumbashi","Maintenance d’équipements médicaux à Lubumbashi"],
  ["In Lubumbashi, we provide structured preventive maintenance programs and rapid technical intervention services. Our approach reduces unexpected breakdowns, improves equipment reliability, and helps clinics control operational costs.","À Lubumbashi, nous proposons des programmes de maintenance préventive et des interventions techniques rapides. Notre approche réduit les pannes imprévues, améliore la fiabilité des équipements et aide les cliniques à maîtriser leurs coûts."],
  ["Need urgent repair or long-term maintenance support?","Besoin d’une réparation urgente ou d’un suivi à long terme ?"],
  ["Request Technical Support","Demander une assistance"],
  ["New Specialization: Dialysis Systems","Nouvelle spécialité : la dialyse"],
  ["Comprehensive maintenance for Hemodialysis & Water Treatment Units.","Maintenance complète des appareils d’hémodialyse et des unités de traitement d’eau."],
  ["Request Dialysis Audit","Demander un audit de dialyse"],
  ["Structured Support","Un suivi organisé"],["Maintenance Packages","Forfaits de maintenance"],
  ["Reduce downtime and extend equipment lifespan with our professional monthly contract models.","Réduisez les pannes et prolongez la vie de vos équipements avec nos contrats mensuels."],
  ["Basic Plan","Forfait Basique"],["Standard Plan","Forfait Standard"],["Premium Plan","Forfait Premium"],["Custom","Sur devis"],["Most Popular","Le plus choisi"],
  ["$200 / Month","200 $ / mois"],["$400 / Month","400 $ / mois"],["$89.99 / Month","89,99 $ / mois"],["$200","200 $"],["$400","400 $"],["/ Month","/ mois"],["/Month","/mois"],["Learn more","En savoir plus"],["$89.99 / Month Learn more","89,99 $ / mois, en savoir plus"],
  ["Ideal for small clinics with standard diagnostic needs.","Pour les petites cliniques aux besoins de diagnostic courants."],
  ["Comprehensive coverage for busy medical centers.","Couverture complète pour les centres médicaux très fréquentés."],
  ["Tailored solutions for large hospitals and specialist centers.","Solutions sur mesure pour les grands hôpitaux et centres spécialisés."],
  ["72 Hours Response Time","Intervention sous 72 heures"],["72 Hours","72 heures"],["Response Time","de délai d’intervention"],
  ["48 Hours Priority Response","Intervention prioritaire sous 48 heures"],["48 Hours","48 heures"],["Priority Response","de délai prioritaire"],
  ["24 Hours Critical Support","Assistance critique sous 24 heures"],["24 Hours","24 heures"],["Critical Support","pour les urgences"],
  ["Scheduled Preventive Maintenance","Maintenance préventive planifiée"],["Basic Service Reporting","Rapport d’intervention simple"],
  ["Preventive & Corrective Maintenance Included","Maintenance préventive et corrective incluse"],["Detailed Maintenance Reporting","Rapports de maintenance détaillés"],
  ["Full Performance Tracking","Suivi complet des performances"],["Highest Priority Technical Support","Assistance technique en priorité absolue"],
  ["Get Started","Commencer"],["Select Standard","Choisir Standard"],["Contact for Quote","Demander un devis"],
  ["Equipment We Service","Équipements pris en charge"],
  ["Our team is trained in the latest safety and inspection standards to ensure every device in your inventory performs at its peak.","Notre équipe est formée aux normes récentes de sécurité et de contrôle pour que chaque appareil de votre parc fonctionne au mieux."],
  ["Dialysis Systems","Systèmes de dialyse"],["X-ray Systems","Appareils de radiographie"],["Ultrasound","Échographie"],["Lab Analyzers","Analyseurs de laboratoire"],["Patient Monitors","Moniteurs de patients"],["Network & ERP","Réseau et ERP"],
  ["Capabilities","Compétences"],["Comprehensive Technical Services","Services techniques complets"],["Dialysis Maintenance","Maintenance de dialyse"],
  ["Expert upkeep for Hemodialysis machines and critical Reverse Osmosis (RO) water treatment systems.","Entretien spécialisé des générateurs d’hémodialyse et des systèmes de traitement d’eau par osmose inverse."],
  ["Safety & Inspection","Sécurité et contrôle"],["Rigorous quality audits to ensure equipment meets international safety and hygiene regulations.","Audits qualité rigoureux pour vérifier la conformité aux règles internationales de sécurité et d’hygiène."],
  ["Staff Training","Formation du personnel"],["Operational training for medical staff to optimize equipment use and handle basic troubleshooting.","Formation du personnel médical à la bonne utilisation des appareils et au dépannage de base."],
  ["Work Showcase","Nos réalisations"],["Our Projects in Action","Nos projets sur le terrain"],["Technical Service","Service technique"],["Installation","Installation"],["Maintenance","Maintenance"],
  ["Dialysis RO System Calibration","Étalonnage d’un système RO de dialyse"],["Laboratory Setup","Mise en place d’un laboratoire"],["In Action","En intervention"],["Maternity Equipment Infant Incubator","Couveuse pour maternité"],["Hematology Analyzer Installation","Installation d’un analyseur d’hématologie"],["Dialysis Installation","Installation de dialyse"],["Echography System and Printers","Échographe et imprimantes"],["Operating Theatre Integration","Intégration au bloc opératoire"],
  ["Let's solve your technical challenges.","Résolvons vos problèmes techniques."],["Phone","Téléphone"],["Email","E-mail"],
  ["Service Request","Demande de service"],["Service Category...","Type de service..."],["Imaging Systems (X-ray/Ultra)","Imagerie (radio, échographie)"],["Lab Equipment","Équipement de laboratoire"],["IT Integration","Intégration informatique"],["Maintenance Contract (Standard/Basic)","Contrat de maintenance (Standard/Basique)"],["Submit Request","Envoyer la demande"],
  ["Engineer Portfolio","Portfolio de l’ingénieur"]
  ];
  // Add your form placeholders here if they are missing, e.g. ["Your Name","Votre nom"]
  var norm = function (s) { return s.replace(/\s+/g, " ").replace(/’/g, "'").trim(); };
  var dict = {};
  T.forEach(function (p) { dict[norm(p[0])] = p[1]; });

  var items = [];
  function add(get, set) {
    var en = get(), fr = dict[norm(en)];
    if (fr === undefined) return;
    var lead = en.match(/^\s*/)[0], tail = en.match(/\s*$/)[0];
    items.push(function (l) { set(l === "fr" ? lead + fr + tail : en); });
  }
  // Keep form values in English so your form handling still works
  document.querySelectorAll("option:not([value])").forEach(function (o) { o.value = o.text; });
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
  while ((n = w.nextNode())) (function (node) {
    if (!/^(SCRIPT|STYLE)$/.test(node.parentNode.nodeName))
      add(function () { return node.nodeValue; }, function (v) { node.nodeValue = v; });
  })(n);
  document.querySelectorAll("[placeholder]").forEach(function (el) {
    add(function () { return el.placeholder; }, function (v) { el.placeholder = v; });
  });
  add(function () { return document.title; }, function (v) { document.title = v; });

  var btn = document.createElement("button");
  btn.type = "button";
  btn.style.cssText = "position:fixed;left:16px;bottom:16px;z-index:9999;padding:10px 16px;border:1px solid #fff;border-radius:6px;background:#0b3d5c;color:#fff;font:600 14px sans-serif;cursor:pointer";
  document.body.appendChild(btn);

  var lang;
  function apply(l) {
    lang = l;
    items.forEach(function (f) { f(l); });
    document.documentElement.lang = l;
    btn.textContent = l === "fr" ? "English" : "Français";
  }
  btn.onclick = function () {
    var next = lang === "fr" ? "en" : "fr";
    apply(next);
    try { localStorage.setItem("lang", next); } catch (e) {}
  };

  // Saved choice first, then device language. French unless English is preferred.
  var saved;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var device = ((navigator.languages && navigator.languages[0]) || navigator.language || "fr").toLowerCase();
  apply(saved === "fr" || saved === "en" ? saved : device.indexOf("en") === 0 ? "en" : "fr");
})();
