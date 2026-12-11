'use strict';

const translations = {
  en: {
    nav_tagline: "Enterprise Security Clearance",
    nav_how_it_works: "How It Works",
    nav_deliverables: "Deliverables",
    nav_calculator: "ROI Calculator",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    nav_book_sprint: "Book 72h Sprint",
    mobile_lang_select: "Language:",

    hero_eyebrow: "72-HOUR ENTERPRISE SECURITY CLEARANCE",
    hero_title_p1: "Stop Letting 200-Question Security Audits",
    hero_title_p2: "Stall Your Enterprise Deals.",
    hero_subtitle: "We map your cloud architecture, draft auditor-grade answers to SIG, CAIQ, and custom vendor questionnaires, and flag compliance red flags in 72 hours&mdash;so your engineering team stays focused on shipping product.",
    hero_primary_cta: "Start Your 72-Hour Sprint",
    hero_secondary_cta: "View Sample Deliverable",
    hero_metric_sla: "72h Target SLA",
    hero_metric_defensible: "Auditor-Defensible",
    hero_metric_lift: "Engineering Lift",
    hero_trust_title: "Defensible architecture mapping for modern cloud stacks & audit standards",

    console_sla_active: "SAMPLE OUTPUT",
    console_metric_q: "Sample Scope",
    console_metric_q_sub: "&#10004; SIG Core Format",
    console_metric_score: "Verification",
    console_metric_score_sub: "Zero Fabrications",
    console_metric_comp: "Compensating Controls",
    console_metric_comp_sub: "Example Remediation",
    console_metric_brief: "Red-Flag Brief",
    console_metric_brief_sub: "With CISO Rebuttals",
    console_terminal_text: "Sample: Mapped AWS KMS envelope encryption & AES-256 for data-at-rest without exposing internal key handles.",
    console_terminal_badge: "Example Output",

    problem_eyebrow: "The Engineering Bottleneck",
    problem_title: "Enterprise Sales Shouldn't Hijack Your Engineering Roadmap",
    problem_subtitle: "When a six-figure contract sends over a 200-question security assessment, standard startups face three painful traps:",
    problem_c1_tag: "TRAP 01",
    problem_c1_title: "30+ Hours of Lost Dev Time",
    problem_c1_desc: "Your CTO, VP of Eng, or lead architect shouldn't spend an entire week decoding compliance acronyms (NIST 800-53, SOC 2 CC6.1, FIPS 140-2) instead of shipping product.",
    problem_c1_cost_label: "Avg. Dev Cost:",
    problem_c1_cost_val: "~$4,800 lost in momentum",
    problem_c2_tag: "TRAP 02",
    problem_c2_title: "Stalled Six-Figure Contracts",
    problem_c2_desc: "Enterprise procurement won't countersign until Information Security clears you. Every day of delay puts your quarter at risk, letting the prospect's internal champion lose momentum or shift budgets.",
    problem_c2_slip_label: "Deal Slippage:",
    problem_c2_slip_val: "14 to 30 days added to cycle",
    problem_c3_tag: "TRAP 03",
    problem_c3_title: "Overpriced Compliance Suites",
    problem_c3_desc: "You don't need a $20,000/year Vanta or Drata subscription and a 4-month implementation process just to answer a procurement spreadsheet due by Friday afternoon.",
    problem_c3_suite_label: "Typical Suite:",
    problem_c3_suite_val: "$20k/yr + 120 days lead time",
    problem_banner_quote: "<span class=\"text-brand-secondary font-bold\">The Fora Technologie Reality:</span> Fixed flat rate, 72-hour target delivery, and zero recurring SaaS contracts.",
    problem_banner_action: "Skip the procurement gridlock",

    steps_eyebrow: "72-Hour Target Turnaround",
    steps_title: "From Stalled Spreadsheet to Enterprise-Approved in 3 Steps",
    steps_subtitle: "A structured protocol designed specifically for busy engineering leadership.",
    step1_tag: "30 MIN INTEL",
    step1_title: "30-Minute Stack Intake",
    step1_desc: "Share your buyer's questionnaire format (Excel, CSV, Whistic, or portal). Complete our concise technical architecture checklist covering IAM, AWS/GCP topology, encryption, backups, and SDLC pipeline.",
    step1_footer: "Async form or 15-min security engineering call",
    step2_tag: "HOURS 1&ndash;48",
    step2_title: "Engineering & Control Mapping",
    step2_desc: "We translate your actual infrastructure into accurate, defensible security answers. For controls you don't yet possess (e.g. formal pen-tests), we articulate truthful compensating controls and roadmap milestones.",
    step2_footer: "Zero fabrication, truthful disclosure",
    step3_tag: "HOUR 72",
    step3_title: "72-Hour Delivery & Loom Walkthrough",
    step3_desc: "Receive your completed questionnaire in original format, plus an <span class=\"text-white font-medium\">Executive Red-Flag Brief</span> highlighting buyer-specific scrutiny areas and a personalized Loom video briefing your team.",
    step3_footer: "Includes 1 round of buyer revisions",

    deliv_eyebrow: "Auditor-Grade Deliverables",
    deliv_title: "See the Quality That Clears Fortune 500 Security Desks",
    deliv_subtitle: "Inspect a sample of our control mapping and executive red-flag defense memo. We never fabricate answers; we articulate truthful compensating controls.",
    tab1_label: "Spreadsheet Row Inspector",
    tab2_label: "Executive Red-Flag Memo",
    tab3_label: "Buyer Defense Talking Points",

    inspector_buyer_q_label: "Buyer Question:",
    inspector_buyer_q_topic: "Third-Party Penetration Testing",
    inspector_naive_badge: "Naive Founder Response (Deal Killer)",
    inspector_naive_status: "Procurement Rejection",
    inspector_q_text: 'Question: "Provide your latest external third-party penetration test executive summary (conducted within the last 12 months)."',
    inspector_naive_ans: '"No, we do not have an external pen test yet because we are a seed-stage startup with 12 engineers. We plan to do one next year after our Series A."',
    inspector_naive_fail_reason: '<strong>Why it fails:</strong> Triggers immediate procurement security hold. Enterprise risk committees cannot approve an unmitigated "No" without compensatory evidence.',
    inspector_fora_badge: "Fora Technologie Sample Answer",
    inspector_fora_status: "Auditor-Grade &bull; Truthful",
    inspector_fora_formulation: "Defense Formulation: Compensating Automated Controls + Scheduled Audit",
    inspector_fora_ans: '"Our cloud-native environment enforces weekly automated DAST/SAST vulnerability scans (Snyk &amp; GitHub Advanced Security) and continuous infrastructure drift detection via AWS Inspector. Zero high or critical CVEs remain open >14 days per our SLA. Formal third-party gray-box penetration testing is scheduled under our SOC 2 Type II roadmap. Interim automated scan summaries and architecture threat models are attached under Exhibit B."',
    inspector_fora_pass_reason: "<strong>Why it passes:</strong> Truthful, articulates compensating automated tooling, establishes a clear audit schedule, and provides interim artifacts.",
    inspector_artifact_note: 'Supporting Artifact Generated: <span class="text-white font-semibold">Exhibit B &mdash; Continuous Vulnerability Management Policy &amp; Architecture Boundary Diagram</span>',
    inspector_audit_pass: "Sample Status: PASS",

    memo_confidential: "SAMPLE DELIVERABLE",
    memo_prepared_for: "Prepared for: CTO &amp; Lead Counsel",
    memo_header: '// SAMPLE ASSESSMENT: PROSPECT "ACME GLOBAL" (5,000+ EMPLOYEES)',
    memo_intro: 'Acme Global\'s InfoSec team is utilizing a strict SIG Core baseline. We have isolated <span class="text-amber-400 font-bold">2 Critical Procurement Tripwires</span> that will trigger scrutiny during the security desk review:',
    memo_tw1_title: "1. Multi-Tenant Database Isolation (Question #87)",
    memo_tw1_body: "<strong>Risk:</strong> Acme assumes single-tenant isolation. Your Postgres stack is multi-tenant using row-level security (RLS).<br><strong>Our Defense Framing:</strong> Framed under AWS RDS with strict PostgreSQL RLS policies cryptographically keyed to tenant UUIDs. Included automated regression tests verifying cross-tenant leakage prevention in your CI/CD pipeline.",
    memo_tw2_title: "2. Customer Data Deletion &amp; Backup Purging (Question #142)",
    memo_tw2_body: "<strong>Risk:</strong> Acme requires complete hard-deletion across immutable S3 cold backups within 48 hours.<br><strong>Our Defense Framing:</strong> Cited cryptographic erasure (crypto-shredding). When a tenant requests purge, their master KMS envelope key is destroyed, rendering all cold encrypted backups unrecoverable in compliance with GDPR Article 17 and NIST SP 800-88 Rev. 1.",
    memo_recommendation: "&#10004; Fora Technologie Recommendation: Submit without preemptive confessions. Use our Section 4 talking points if Acme requests a 15-minute CISO validation call.",

    tp_badge: "CISO CALL CHEAT SHEET",
    tp_subtitle: "For Your 15-Min Security Call",
    tp_assurance: "Structured Preparation",
    tp_q1_ask: 'If Buyer Asks: "Where is your SOC 2 Type II report?"',
    tp_q1_ans: '"Our underlying cloud hosting (AWS us-east-1) is SOC 2 Type II, ISO 27001, and FedRAMP certified. Our application-level SOC 2 observation window is in progress. We are happy to issue our signed Bridge Letter and architecture documentation under mutual NDA."',
    tp_q2_ask: 'If Buyer Asks: "Who has production DB access?"',
    tp_q2_ans: '"Direct production database access is restricted by policy to zero standing privileges. Access requires ephemeral, MFA-authenticated jump sessions with full session logging, reserved exclusively for lead site reliability engineers with an approved incident ticket."',
    tp_footer_note: "&#128161; Every Fora Technologie sprint deliverable includes an executive briefing video and full rebuttal scripts for enterprise procurement review.",

    calc_badge: "DEAL VELOCITY &amp; ROI CALCULATOR",
    calc_title: "Calculate the Hidden Cost of Security Questionnaire Stalls",
    calc_subtitle: "When your lead engineers spend 35 hours filling out compliance cells, the cost isn't just their engineering salary&mdash;it's delayed contract signature and sales quarter slippage.",
    calc_acv_label: "Average Enterprise Contract Value (ACV):",
    calc_deals_label: "Quarterly Security Assessments Received:",
    calc_rate_label: "CTO / Senior Eng Blended Hourly Rate:",
    calc_card_header: "Quarterly Analysis",
    calc_card_advantage: "Fora Technologie Advantage",
    calc_dollars_saved_label: "Eng Dollars Saved",
    calc_pipeline_label: "Pipeline Protected",
    calc_pipeline_sub: "Faster security clearance",
    calc_invest_label: "Fora Flat Investment:",
    calc_roi_label: "Estimated Net ROI:",
    calc_lock_cta: "Request 72-Hour Sprint",

    pricing_eyebrow: "Predictable, Flat-Rate Pricing",
    pricing_title: "Transparent Investment. Zero Recurring SaaS Traps.",
    pricing_subtitle: "No 12-month lock-in contracts, no per-seat billing. Pick the sprint that solves your current bottleneck or retain us fractionally.",
    price_onetime: "one-time",
    price_monthly: "/ month",
    tier1_badge: "TIER 01 &bull; FOR ACTIVE DEALS",
    tier1_name: "The Deal-Closer Sprint",
    tier1_desc: "For startups with an active enterprise deal blocked by a security questionnaire due this week.",
    tier1_f1: "<strong>1 Complete Vendor Questionnaire</strong> (up to 250 questions)",
    tier1_f2: "<strong>72-Hour Target Turnaround</strong>",
    tier1_f3: "30-Min Technical Stack Intake (async or call)",
    tier1_f4: "Executive Remediation &amp; Red-Flag Brief",
    tier1_f5: "1 Full Round of Buyer Follow-Up Revisions",
    tier1_cta: "Book Deal-Closer Sprint",
    tier1_sub: "Immediate onboarding upon confirmation",

    tier2_ribbon: "MOST POPULAR FOR SERIES A",
    tier2_badge: "TIER 02 &bull; FULL FOUNDATION",
    tier2_name: "Enterprise Readiness Pack",
    tier2_desc: "Complete questionnaire clearance plus the reusable policy foundation to ace all future buyer audits.",
    tier2_f1: "<strong>Everything in Deal-Closer Sprint</strong>",
    tier2_f2: "<strong>4 Custom Core Security Policies:</strong> Access Control (IAM), Incident Response, Encryption &amp; Key Mgmt, Business Continuity",
    tier2_f3: "<strong>Master Reusable Security Answer Bank</strong> for your sales team to answer future RFPs faster",
    tier2_f4: "5-Business-Day Complete Delivery Turnaround",
    tier2_f5: "Custom Loom Walkthrough Video for Sales Team",
    tier2_cta: "Get Enterprise Ready",
    tier2_sub: "Reusable across future enterprise RFPs",

    tier3_badge: "TIER 03 &bull; ONGOING COVERAGE",
    tier3_name: "Fractional Security Desk",
    tier3_desc: "Ongoing security desk representation for growing B2B teams closing enterprise pipeline monthly.",
    tier3_f1: "<strong>Up to 3 Vendor Questionnaires</strong> per month",
    tier3_f2: "<strong>Direct Representation on 1 Buyer Security Call</strong> per month with our lead security consultant",
    tier3_f3: "Quarterly External Attack Surface &amp; Vulnerability Review",
    tier3_f4: "Dedicated Shared Slack Channel (4-hour business response)",
    tier3_f5: "No annual lock-in; cancel anytime",
    tier3_cta: "Subscribe Monthly",
    tier3_sub: "Dedicated monthly advisory retainer",
    pricing_guarantee: "<strong>72-Hour Delivery Commitment:</strong> Target turnaround is 72 hours from completed technical intake and executed MNDA, governed by our <span class=\"underline\">Terms of Service</span>.",

    faq_eyebrow: "Technical Due Diligence",
    faq_title: "Frequently Asked Questions",
    faq_subtitle: "Direct, technical answers to common founder and engineering leadership questions.",
    faq_q1: "Do you fabricate answers if we don't have a control in place?",
    faq_a1: "<p class=\"mb-3\"><strong class=\"text-white\">Never.</strong> Fabricating answers on a security questionnaire constitutes contractual misrepresentation and exposes your startup to severe legal liability or rescinded enterprise contracts.</p><p>Instead, Fora Technologie accurately frames <strong>truthful compensating controls</strong> and concrete roadmap commitments. For example, if you don't have a formal annual third-party pen-test, we highlight your continuous automated SAST/DAST scanning, cloud posture monitoring, and scheduled audit timeline.</p>",
    faq_q2: "What questionnaire formats do you support?",
    faq_a2: "<p>We support standard and custom vendor security formats, including:</p><ul class=\"list-disc list-inside mt-2 space-y-1 text-slate-300\"><li><strong>Standard Frameworks:</strong> SIG Core, SIG Lite (Shared Assessments), CSA CAIQ v4, VSA (Vendor Security Alliance).</li><li><strong>Spreadsheets &amp; Documents:</strong> Custom Excel files (.xlsx, .xlsm), CSVs, Google Sheets, Word documents.</li><li><strong>Online Portals:</strong> Whistic, Vanta, Drata, OneTrust, Panorays, ProcessUnity, and custom enterprise procurement web portals.</li></ul>",
    faq_q3: "How much time does this require from my engineering team?",
    faq_a3: "<p><strong>Just 30 minutes upfront.</strong> You can either complete our asynchronous technical architecture checklist or hop on a 20-to-30-minute intake call with our security lead. We ask focused questions about your cloud setup, SSO/MFA policies, CI/CD pipeline, and database encryption.</p>",
    faq_q4: "How do you handle NDA and data confidentiality?",
    faq_a4: "<p class=\"mb-2\">We execute a <strong>Mutual Non-Disclosure Agreement (MNDA)</strong> prior to reviewing any architecture documents or customer spreadsheets.</p><p>Furthermore, <strong>Fora Technologie never asks for or accepts production credentials, database keys, or repository source code access</strong>. All answers are formulated through high-level architecture topology, infrastructure configurations, and policy declarations.</p>",
    faq_q5: "What if the buyer's security team sends follow-up questions?",
    faq_a5: "<p>Every sprint tier includes <strong>1 full round of buyer follow-up revisions at no additional charge</strong>. If the buyer's InfoSec reviewer asks for clarifications on specific controls, forward their notes and we will prepare refined responses within 24 hours.</p>",

    final_capacity: "72-HOUR TURNAROUND AVAILABLE",
    final_title: "Have an enterprise deal waiting on security review?",
    final_subtitle: "Send us the questionnaire scope today. Get it back auditor-ready in 72 hours.",
    final_cta_schedule: "Schedule 15-Min Intro Call",
    final_cta_upload: "Request Security Sprint",
    final_point1: "Mutual NDA Prior to Review",
    final_point2: "No Production Access Needed",
    final_point3: "72-Hour Target Turnaround",

    footer_rights: "All rights reserved.",
    footer_sub: "Auditor-grade vendor security clearances for fast-moving SaaS engineering teams.",
    footer_nda: "Mutual NDA Terms",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",

    modal_intake_eyebrow: "Fora Technologie Fast Intake",
    modal_intake_title: "Book Your 72-Hour Security Sprint",
    modal_intake_subtitle: "Share your sprint details below. We will send a Mutual NDA and secure upload link upon confirmation.",
    modal_label_plan: "Selected Sprint Plan",
    modal_label_email: "Work Email *",
    modal_label_role: "Company &amp; Role *",
    modal_label_infra: "Primary Cloud Architecture",
    modal_label_upload: "Questionnaire Filename / Scope (Optional)",
    modal_dropzone_text: "Select your .xlsx, .csv, or PDF to note its filename, or <span class=\"text-brand-accent underline\">browse files</span>",
    modal_dropzone_sub: "Filename &amp; size only &bull; Secure upload link sent after Mutual NDA execution",
    modal_mnda_check: "I acknowledge the Mutual NDA summary and request a signed MNDA prior to sharing confidential files.",
    modal_submit_cta: "Submit Sprint Request",
    modal_email_fallback_note: "Prefer to reach out directly? Email:",
    modal_success_title: "Sprint Request Received",
    modal_success_desc: "Your sprint request has been logged. Our security desk will follow up with your Mutual NDA and secure upload link.",
    modal_success_email_btn: "Open in Email Client to Send Directly",
    modal_success_return: "Return to Fora Technologie",

    mnda_eyebrow: "Legal Protection",
    mnda_title: "Mutual Non-Disclosure Agreement (MNDA) Summary",
    mnda_btn_ack: "Understood &amp; Acknowledged",

    priv_title: "Fora Technologie Privacy Policy",
    priv_date: "Effective Date: January 1, 2026",
    priv_btn_close: "Close",

    terms_title: "Fora Technologie Terms of Service",
    terms_date: "Effective Date: January 1, 2026",
    terms_btn_close: "Close"
  },

  fr: {
    nav_tagline: "Validation Sécurité Grands Comptes",
    nav_how_it_works: "Comment ça marche",
    nav_deliverables: "Livrables",
    nav_calculator: "Calculateur ROI",
    nav_pricing: "Tarifs",
    nav_faq: "FAQ",
    nav_book_sprint: "Réserver le Sprint 72h",
    mobile_lang_select: "Langue :",

    hero_eyebrow: "VALIDATION SÉCURITÉ GRAND COMPTE EN 72 HEURES",
    hero_title_p1: "Ne Laissez Plus les Questionnaires de Sécurité de 200 Questions",
    hero_title_p2: "Bloquer Vos Deals Grands Comptes.",
    hero_subtitle: "Nous cartographions votre architecture cloud, rédigeons des réponses conformes aux exigences des auditeurs (SIG, CAIQ, VSA et grilles sur-mesure) et identifions vos zones de risque en 72 heures&mdash;pour que vos ingénieurs restent concentrés sur le produit.",
    hero_primary_cta: "Lancer Votre Sprint 72 Heures",
    hero_secondary_cta: "Voir un Exemple de Livrable",
    hero_metric_sla: "Délai Cible 72h",
    hero_metric_defensible: "Défendable en Audit",
    hero_metric_lift: "30 Min d'Implication Dev",
    hero_trust_title: "Cartographie d'architecture défendable pour les stacks cloud modernes & standards d'audit",

    console_sla_active: "EXEMPLE DE LIVRABLE",
    console_metric_q: "Périmètre Exemple",
    console_metric_q_sub: "&#10004; Format SIG Core",
    console_metric_score: "Vérification",
    console_metric_score_sub: "Zéro Fausse Déclaration",
    console_metric_comp: "Mesures Compensatoires",
    console_metric_comp_sub: "Exemple de Remédiation",
    console_metric_brief: "Mémo Risques",
    console_metric_brief_sub: "Avec Réponses CISO",
    console_terminal_text: "Exemple : Chiffrement d'enveloppe AWS KMS & AES-256 cartographiés sans exposition des clés cryptographiques internes.",
    console_terminal_badge: "Exemple de Sortie",

    problem_eyebrow: "Le Goulot d'Étranglement Technique",
    problem_title: "Les Ventes Entreprises Ne Doivent Pas Détourner Votre Roadmap",
    problem_subtitle: "Lorsqu'un prospect grand compte à six chiffres vous soumet une grille de 200 questions de sécurité, trois pièges majeurs menacent votre startup :",
    problem_c1_tag: "PIÈGE 01",
    problem_c1_title: "30+ Heures de Dev Perdues",
    problem_c1_desc: "Votre CTO ou Lead Architect ne devrait pas passer une semaine entière à décrypter le jargon de conformité (NIST 800-53, SOC 2 CC6.1, FIPS 140-2) au lieu de livrer des fonctionnalités.",
    problem_c1_cost_label: "Coût Dev Estimé :",
    problem_c1_cost_val: "~4 800 $ perdus en vélocité",
    problem_c2_tag: "PIÈGE 02",
    problem_c2_title: "Contrats à Six Chiffres Bloqués",
    problem_c2_desc: "Le service achats ne signera rien tant que l'équipe sécurité (RSSI) n'aura pas donné son feu vert. Chaque jour de retard fragilise votre trimestre et risque d'éroder l'engagement de votre champion.",
    problem_c2_slip_label: "Allongement du Cycle :",
    problem_c2_slip_val: "+14 à 30 jours de retard",
    problem_c3_tag: "PIÈGE 03",
    problem_c3_title: "Logiciels de Conformité Surévalués",
    problem_c3_desc: "Vous n'avez pas besoin d'un abonnement Vanta ou Drata à 20 000 $/an et de 4 mois d'intégration juste pour répondre à une grille de sécurité exigée pour vendredi.",
    problem_c3_suite_label: "Outils Traditionnels :",
    problem_c3_suite_val: "20k$/an + 120 jours de délai",
    problem_banner_quote: "<span class=\"text-brand-secondary font-bold\">L'Approche Fora Technologie :</span> Tarif forfaitaire fixe, livraison cible en 72 heures et zéro abonnement logiciel contraignant.",
    problem_banner_action: "Éviter le blocage des achats",

    steps_eyebrow: "Délai Cible de 72 Heures",
    steps_title: "De la Grille Excel Bloquée à la Signature en 3 Étapes",
    steps_subtitle: "Un protocole structuré spécialement conçu pour les équipes tech sous tension.",
    step1_tag: "30 MIN D'INTEL",
    step1_title: "Intake Technique de 30 Minutes",
    step1_desc: "Partagez le format du questionnaire acheteur (Excel, CSV ou portail). Remplissez notre formulaire concis couvrant votre IAM, topologie AWS/GCP, chiffrement, sauvegardes et CI/CD.",
    step1_footer: "Formulaire asynchrone ou appel ingénierie de 15 min",
    step2_tag: "HEURES 1&ndash;48",
    step2_title: "Cartographie & Mesures Compensatoires",
    step2_desc: "Nous traduisons votre infrastructure réelle en réponses techniques défendables. Pour les exigences non encore en place (ex. tests d'intrusion externes), nous formalisons des mesures compensatoires véridiques.",
    step2_footer: "Zéro invention, transparence totale",
    step3_tag: "HEURE 72",
    step3_title: "Livraison en 72h & Vidéo Débrief Loom",
    step3_desc: "Recevez votre questionnaire complété dans son format d'origine, un <span class=\"text-white font-medium\">Mémo Risques Exécutif</span> mettant en lumière les points sensibles et une vidéo Loom expliquant la stratégie.",
    step3_footer: "Inclut 1 cycle complet de révisions acheteur",

    deliv_eyebrow: "Livrables de Qualité Audit",
    deliv_title: "La Qualité qui Convainc les RSSI et Équipes Achats",
    deliv_subtitle: "Explorez un exemple de cartographie de contrôles et de mémo de défense. Nous n'inventons jamais rien : nous articulons des mesures compensatoires véridiques.",
    tab1_label: "Inspecteur de Ligne Excel",
    tab2_label: "Mémo Risques Exécutif",
    tab3_label: "Argumentaire Face au RSSI",

    inspector_buyer_q_label: "Question Acheteur :",
    inspector_buyer_q_topic: "Tests d'Intrusion Tiers (Pen-Test)",
    inspector_naive_badge: "Réponse Fondateur Naïve (Deal Killer)",
    inspector_naive_status: "Rejet par le Service Sécurité",
    inspector_q_text: 'Question : "Fournissez la synthèse de votre dernier test d\'intrusion externe réalisé par un tiers au cours des 12 derniers mois."',
    inspector_naive_ans: '"Non, nous n\'avons pas encore réalisé de test d\'intrusion externe car nous sommes une startup early-stage de 12 ingénieurs. Nous prévoyons de le faire après notre Série A."',
    inspector_naive_fail_reason: "Pourquoi c'est rejeté : Déclenche un blocage immédiat par le comité des risques. Un grand compte ne peut accepter un \"Non\" brut sans mesure de compensation formelle.",
    inspector_fora_badge: "Exemple de Réponse Fora Technologie",
    inspector_fora_status: "Qualité Audit &bull; Véridique",
    inspector_fora_formulation: "Formulation : Mesures Compensatoires Automatisées + Audit Programmé",
    inspector_fora_ans: '"Notre environnement cloud applique des scans hebdomadaires automatisés SAST/DAST (Snyk et GitHub Advanced Security) ainsi qu\'une détection continue de dérive via AWS Inspector. Zéro vulnérabilité critique ou élevée n\'excède 14 jours de résolution selon notre SLA. Un test d\'intrusion en boîte grise est planifié dans notre feuille de route SOC 2 Type II. Les rapports automatisés intermédiaires et le modèle de menaces sont joints en Annexe B."',
    inspector_fora_pass_reason: "Pourquoi c'est validé : Véridique, valorise l'outillage automatisé continu, formalise un calendrier d'audit et fournit des preuves intermédiaires.",
    inspector_artifact_note: 'Annexe Générée : <span class="text-white font-semibold">Annexe B &mdash; Politique de Gestion Continue des Vulnérabilités &amp; Schéma d\'Architecture</span>',
    inspector_audit_pass: "Statut Exemple : VALIDÉ",

    memo_confidential: "EXEMPLE DE LIVRABLE",
    memo_prepared_for: "Destinataires : CTO &amp; Direction Juridique",
    memo_header: '// EXEMPLE D\'ÉVALUATION : COMPTE "ACME CORP" (5 000+ SALARIÉS)',
    memo_intro: 'L\'équipe cybersécurité d\'Acme applique une grille SIG Core stricte. Nous avons identifié <span class="text-amber-400 font-bold">2 Points de Vigilance Majeurs</span> qui feront l\'objet d\'un examen approfondi :',
    memo_tw1_title: "1. Isolation de la Base de Données Multi-Tenant (Question #87)",
    memo_tw1_body: "<strong>Risque :</strong> Acme exige une étanchéité stricte. Votre architecture Postgres est multi-tenant avec Row-Level Security (RLS).<br><strong>Notre Cadrage :</strong> Présenté sous AWS RDS avec des politiques RLS PostgreSQL strictes indexées cryptographiquement sur l'UUID du tenant, renforcées par des tests de non-régression automatisés en CI/CD.",
    memo_tw2_title: "2. Purge et Suppression des Données dans les Backups (Question #142)",
    memo_tw2_body: "<strong>Risque :</strong> Acme réclame un effacement physique complet des sauvegardes froides sous 48h.<br><strong>Notre Cadrage :</strong> Effacement cryptographique (crypto-shredding). La destruction de la clé KMS du tenant rend les sauvegardes chiffrées irrécupérables conformément au RGPD Article 17 et NIST SP 800-88.",
    memo_recommendation: "&#10004; Recommandation Fora Technologie : Soumettre le dossier sans concession anticipée. Utilisez nos éléments de réponse pour l'éventuel appel de 15 minutes avec le RSSI.",

    tp_badge: "GUIDE D'ENTRETIEN RSSI",
    tp_subtitle: "Pour Votre Échange Sécurité de 15 Min",
    tp_assurance: "Préparation Structurée",
    tp_q1_ask: 'Si le client demande : "Où est votre rapport SOC 2 Type II ?"',
    tp_q1_ans: '"Notre infrastructure d\'hébergement (AWS) est certifiée SOC 2 Type II, ISO 27001 et FedRAMP. La période d\'observation de notre application est en cours. Nous mettons à disposition notre Bridge Letter signée et nos schémas d\'architecture sous accord de confidentialité (MNDA)."',
    tp_q2_ask: 'Si le client demande : "Qui a accès à la base de production ?"',
    tp_q2_ans: '"Aucun accès permanent par défaut en production. Les accès nécessitent des sessions éphémères authentifiées par MFA avec journalisation complète, strictement restreintes aux Lead SRE pour des incidents approuvés."',
    tp_footer_note: "&#128161; Chaque livrable Fora Technologie inclut un débriefing vidéo et les éléments de langage complets pour franchir le filtre des achats.",

    calc_badge: "CALCULATEUR DE VÉLOCITÉ &amp; ROI",
    calc_title: "Calculez le Coût Caché des Questionnaires de Sécurité Bloqués",
    calc_subtitle: "Lorsque vos meilleurs ingénieurs passent 35 heures sur des fichiers Excel de conformité, le coût ne se limite pas à leur salaire : c'est un trimestre de vente décalé et du cash bloqué.",
    calc_acv_label: "Valeur Moyenne de Contrat Annuel (ACV) :",
    calc_deals_label: "Nombre de Questionnaires par Trimestre :",
    calc_rate_label: "Taux Horaire Moyen CTO / Lead Dev :",
    calc_card_header: "Bilan Trimestriel",
    calc_card_advantage: "Avantage Fora Technologie",
    calc_dollars_saved_label: "Économies R&amp;D",
    calc_pipeline_label: "Pipeline Sécurisé",
    calc_pipeline_sub: "Validation accélérée",
    calc_invest_label: "Forfait Fixe Fora :",
    calc_roi_label: "Multiplicateur de ROI Net :",
    calc_lock_cta: "Demander un Sprint 72h",

    pricing_eyebrow: "Tarification Forfaitaire Claire",
    pricing_title: "Investissement Fixe et Transparent. Zéro Piège SaaS.",
    pricing_subtitle: "Aucun engagement de 12 mois, aucun tarif par utilisateur. Choisissez le sprint adapté à votre deal ou déléguez vos audits au mois.",
    price_onetime: "forfait unique",
    price_monthly: "/ mois",
    tier1_badge: "NIVEAU 01 &bull; DEALS EN COURS",
    tier1_name: "Le Sprint Deal-Closer",
    tier1_desc: "Pour les startups ayant un contrat entreprise en attente d'une validation sécurité urgente.",
    tier1_f1: "<strong>1 Questionnaire Complet</strong> (jusqu'à 250 questions)",
    tier1_f2: "<strong>Délai Cible de 72 Heures</strong>",
    tier1_f3: "Intake Technique de 30 Min (asynchrone ou visio)",
    tier1_f4: "Mémo Risques &amp; Plan d'Action Recommandé",
    tier1_f5: "1 Cycle Complet de Réponses aux Retours Acheteur",
    tier1_cta: "Réserver le Sprint Deal-Closer",
    tier1_sub: "Prise en charge immédiate après confirmation",

    tier2_ribbon: "LE PLUS CHOISI EN SÉRIE A",
    tier2_badge: "NIVEAU 02 &bull; PACK COMPLET",
    tier2_name: "Pack Maturité Entreprise",
    tier2_desc: "Validation complète du questionnaire plus les 4 politiques de sécurité réutilisables pour tous vos prochains deals.",
    tier2_f1: "<strong>Tout le contenu du Sprint Deal-Closer</strong>",
    tier2_f2: "<strong>4 Politiques de Sécurité Clés :</strong> Contrôle d'Accès (IAM), Réponse aux Incidents, Chiffrement &amp; Clés, Continuité d'Activité",
    tier2_f3: "<strong>Banque Centrale de Réponses de Sécurité</strong> pour accélérer vos futurs appels d'offres",
    tier2_f4: "Livraison Complète en 5 Jours Ouvrés",
    tier2_f5: "Vidéo Loom Personnalisée pour Former les Sales",
    tier2_cta: "Passer au Standard Grand Compte",
    tier2_sub: "Réutilisable sur vos futurs appels d'offres",

    tier3_badge: "NIVEAU 03 &bull; COUVERTURE CONTINUE",
    tier3_name: "Desk Sécurité Fractionné",
    tier3_desc: "Gestion continue de la sécurité pré-vente pour les startups B2B signant des contrats enterprise chaque mois.",
    tier3_f1: "<strong>Jusqu'à 3 Questionnaires Sécurité</strong> par mois",
    tier3_f2: "<strong>Présence Directe sur 1 Call RSSI Client</strong> par mois avec notre expert cybersécurité",
    tier3_f3: "Revue Trimestrielle de Surface d'Attaque Externe",
    tier3_f4: "Canal Slack Dédié Partagé (réponse sous 4h ouvrées)",
    tier3_f5: "Sans engagement annuel, résiliable à tout moment",
    tier3_cta: "S'Abonner au Mois",
    tier3_sub: "Accompagnement mensuel dédié",
    pricing_guarantee: "<strong>Engagement de Délai 72 Heures :</strong> Délai cible de 72 heures après réception de l'intake technique et signature du MNDA, selon nos <span class=\"underline\">Conditions Générales</span>.",

    faq_eyebrow: "Due Diligence Technique",
    faq_title: "Questions Fréquentes",
    faq_subtitle: "Réponses directes et sans détour aux questions des fondateurs et directeurs techniques.",
    faq_q1: "Inventez-vous des réponses si nous n'avons pas un contrôle en place ?",
    faq_a1: "<p class=\"mb-3\"><strong class=\"text-white\">Absolument jamais.</strong> Déclarer des mesures inexactes constitue une fausse déclaration contractuelle qui expose votre entreprise à des poursuites et à l'annulation du contrat.</p><p>À la place, Fora Technologie formule avec précision des <strong>mesures compensatoires véridiques</strong> et des engagements de feuille de route crédibles. Par exemple, en l'absence de pen-test annuel, nous mettons en avant vos scans SAST/DAST automatisés, la surveillance cloud et le calendrier d'audit prévu.</p>",
    faq_q2: "Quels formats de questionnaires prenez-vous en charge ?",
    faq_a2: "<p>Nous traitons les formats standards et personnalisés :</p><ul class=\"list-disc list-inside mt-2 space-y-1 text-slate-300\"><li><strong>Standards Internationaux :</strong> SIG Core, SIG Lite (Shared Assessments), CSA CAIQ v4, VSA.</li><li><strong>Fichiers Bureautiques :</strong> Tableurs Excel (.xlsx, .xlsm), CSV, Google Sheets, documents Word.</li><li><strong>Portails en Ligne :</strong> Whistic, Vanta, Drata, OneTrust, Panorays, ProcessUnity et portails d'achat internes.</li></ul>",
    faq_q3: "Combien de temps cela demande-t-il à notre équipe technique ?",
    faq_a3: "<p><strong>Seulement 30 minutes au total.</strong> Soit via notre formulaire d'architecture technique asynchrone, soit lors d'un échange visio de 20 à 30 minutes avec notre responsable sécurité. Nous posons des questions ciblées sur votre configuration cloud, gestion des identités, sauvegardes et pipeline CI/CD.</p>",
    faq_q4: "Comment gérez-vous la confidentialité et l'accord NDA ?",
    faq_a4: "<p class=\"mb-2\">Nous signons systématiquement un <strong>Accord de Non-Divulgation Mutuel (MNDA)</strong> avant d'avoir accès à vos documents ou à la grille de votre prospect.</p><p>De plus, <strong>Fora Technologie ne demande et n'accepte aucun identifiant de production, clé de base de données ou accès au code source</strong>. Tout est formulé d'après vos principes d'architecture et configurations de haut niveau.</p>",
    faq_q5: "Que se passe-t-il si l'équipe sécurité du client a des questions complémentaires ?",
    faq_a5: "<p>Chaque formule inclut <strong>1 cycle complet de révision et de réponses complémentaires sans frais additionnels</strong>. Transmettez-nous simplement les remarques de l'auditeur et nous préparons les clarifications sous 24 heures.</p>",

    final_capacity: "DÉLAI CIBLE DE 72 HEURES DISPONIBLE",
    final_title: "Un contrat grand compte bloqué par un questionnaire ?",
    final_subtitle: "Transmettez-nous votre périmètre aujourd'hui. Recevez vos réponses prêtes pour l'audit en 72 heures.",
    final_cta_schedule: "Planifier un Appel de 15 Min",
    final_cta_upload: "Demander un Sprint Sécurité",
    final_point1: "Accord MNDA Signé au Préalable",
    final_point2: "Aucun Accès Production Requis",
    final_point3: "Délai Cible 72 Heures",

    footer_rights: "Tous droits réservés.",
    footer_sub: "Validation de sécurité pour startups et éditeurs SaaS en phase de négociation grand compte.",
    footer_nda: "Conditions MNDA",
    footer_privacy: "Politique de Confidentialité",
    footer_terms: "Conditions Générales",

    modal_intake_eyebrow: "Intake Express Fora Technologie",
    modal_intake_title: "Réservez Votre Sprint Sécurité 72h",
    modal_intake_subtitle: "Partagez vos coordonnées ci-dessous. Nous vous enverrons un MNDA et un lien de dépôt sécurisé après confirmation.",
    modal_label_plan: "Formule Sélectionnée",
    modal_label_email: "Email Professionnel *",
    modal_label_role: "Entreprise &amp; Rôle *",
    modal_label_infra: "Architecture Cloud Principale",
    modal_label_upload: "Nom du Fichier Questionnaire (Optionnel)",
    modal_dropzone_text: "Sélectionnez votre .xlsx, .csv ou PDF pour noter son nom, ou <span class=\"text-brand-accent underline\">parcourez vos dossiers</span>",
    modal_dropzone_sub: "Nom &amp; taille uniquement &bull; Lien de dépôt sécurisé envoyé après signature du MNDA",
    modal_mnda_check: "J'ai pris connaissance de la synthèse MNDA et demande un accord signé avant tout transfert de fichier confidentiel.",
    modal_submit_cta: "Envoyer la Demande de Sprint",
    modal_email_fallback_note: "Vous préférez envoyer directement par email ? Contactez :",
    modal_success_title: "Demande de Sprint Reçue",
    modal_success_desc: "Votre demande a bien été transmise. Notre équipe sécurité vous répondra avec votre MNDA et le lien de dépôt sécurisé.",
    modal_success_email_btn: "Ouvrir dans votre messagerie pour envoyer",
    modal_success_return: "Retourner sur Fora Technologie",

    mnda_eyebrow: "Protection Juridique",
    mnda_title: "Synthèse de l'Accord de Non-Divulgation Réciproque (MNDA)",
    mnda_btn_ack: "Lu et Approuvé",

    priv_title: "Politique de Confidentialité Fora Technologie",
    priv_date: "Date d'effet : 1er Janvier 2026",
    priv_btn_close: "Fermer",

    terms_title: "Conditions Générales de Service Fora Technologie",
    terms_date: "Date d'effet : 1er Janvier 2026",
    terms_btn_close: "Fermer"
  }
};

let currentLang = 'en';
let attachedFile = null;
let turnstileWidgetId = null;
let turnstileToken = '';
let lastFocusedElement = null;

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function generateReferenceId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return 'FORA-' + window.crypto.randomUUID().slice(0, 8).toUpperCase();
  }
  const bytes = new Uint8Array(4);
  window.crypto.getRandomValues(bytes);
  return 'FORA-' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function showFormError(message) {
  const banner = document.getElementById('formErrorBanner');
  if (!banner) return;
  banner.textContent = message;
  banner.classList.remove('hidden');
}

function clearFormError() {
  const banner = document.getElementById('formErrorBanner');
  if (!banner) return;
  banner.textContent = '';
  banner.classList.add('hidden');
}

function showFileError(message) {
  const el = document.getElementById('fileErrorText');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
}

function clearFileError() {
  const el = document.getElementById('fileErrorText');
  if (!el) return;
  el.textContent = '';
  el.classList.add('hidden');
}

function handleFileSelected(input) {
  clearFileError();
  if (input.files && input.files[0]) {
    const file = input.files[0];
    const allowedExtensions = ['.xlsx', '.xls', '.csv', '.pdf', '.doc', '.docx'];
    const fileName = file.name || '';
    const ext = fileName.slice((fileName.lastIndexOf('.') - 1 >>> 0) + 1).toLowerCase();

    if (!allowedExtensions.includes(ext)) {
      showFileError(
        currentLang === 'fr'
          ? 'Format non autorisé. Utilisez .xlsx, .xls, .csv, .pdf, .doc ou .docx.'
          : 'Only spreadsheet and document files (.xlsx, .xls, .csv, .pdf, .doc, .docx) are permitted.'
      );
      input.value = '';
      attachedFile = null;
      return;
    }

    const maxBytes = 25 * 1024 * 1024;
    if (file.size > maxBytes) {
      showFileError(
        currentLang === 'fr'
          ? 'Le fichier dépasse la limite de 25 Mo.'
          : 'File size exceeds the 25MB limit.'
      );
      input.value = '';
      attachedFile = null;
      return;
    }

    attachedFile = fileName.replace(/[^a-zA-Z0-9._\-\s]/g, '_').slice(0, 100);
    const prompt = document.getElementById('fileUploadPrompt');
    if (prompt) {
      prompt.innerHTML = `<span class="text-brand-secondary font-bold font-mono">&#10004; Selected: ${escapeHTML(attachedFile)} (${(file.size / 1024).toFixed(1)} KB)</span>`;
    }
  }
}

function detectLocale() {
  try {
    const saved = localStorage.getItem('fora_lang');
    if (saved === 'fr' || saved === 'en') {
      return { lang: saved, reason: 'preference' };
    }
  } catch {}

  const browserLangs = navigator.languages || [navigator.language || ''];
  for (const l of browserLangs) {
    if (l && l.toLowerCase().startsWith('fr')) {
      return { lang: 'fr', reason: 'browser_language' };
    }
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const frTimezones = [
      'Europe/Paris', 'Europe/Brussels', 'Europe/Monaco',
      'Europe/Geneva', 'America/Montreal', 'Africa/Casablanca',
      'Africa/Dakar', 'Africa/Abidjan'
    ];
    for (const ftz of frTimezones) {
      if (tz.includes(ftz)) {
        return { lang: 'fr', reason: 'timezone' };
      }
    }
  } catch {}

  return { lang: 'en', reason: 'default' };
}

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  try {
    localStorage.setItem('fora_lang', lang);
  } catch {}

  document.documentElement.setAttribute('lang', lang);

  const btnEn = document.getElementById('langBtnEn');
  const btnFr = document.getElementById('langBtnFr');
  const mobiEn = document.getElementById('mobiLangEn');
  const mobiFr = document.getElementById('mobiLangFr');

  if (lang === 'fr') {
    if (btnFr) btnFr.className = 'px-2.5 py-1 rounded-lg text-white bg-brand-accent transition-all font-semibold shadow-xs';
    if (btnEn) btnEn.className = 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white transition-all';
    if (mobiFr) mobiFr.className = 'px-2.5 py-1 rounded text-white bg-brand-accent font-semibold';
    if (mobiEn) mobiEn.className = 'px-2.5 py-1 rounded text-slate-400';
    const t1 = document.getElementById('tier1Price');
    const t2 = document.getElementById('tier2Price');
    const t3 = document.getElementById('tier3Price');
    if (t1) t1.innerText = '1 500 €';
    if (t2) t2.innerText = '2 800 €';
    if (t3) t3.innerText = '1 200 €';
  } else {
    if (btnEn) btnEn.className = 'px-2.5 py-1 rounded-lg text-white bg-brand-accent transition-all font-semibold shadow-xs';
    if (btnFr) btnFr.className = 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white transition-all';
    if (mobiEn) mobiEn.className = 'px-2.5 py-1 rounded text-white bg-brand-accent font-semibold';
    if (mobiFr) mobiFr.className = 'px-2.5 py-1 rounded text-slate-400';
    const t1 = document.getElementById('tier1Price');
    const t2 = document.getElementById('tier2Price');
    const t3 = document.getElementById('tier3Price');
    if (t1) t1.innerText = '$1,500';
    if (t2) t2.innerText = '$2,800';
    if (t3) t3.innerText = '$1,200';
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key] !== undefined) {
      el.innerHTML = translations[lang][key];
    }
  });

  calculateROI();
  if (window.lucide) window.lucide.createIcons();
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu) mobileMenu.classList.toggle('hidden');
}

function getOpenModal() {
  const modalIds = ['bookingModal', 'ndaModal', 'privacyModal', 'termsModal'];
  for (const id of modalIds) {
    const el = document.getElementById(id);
    if (el && !el.classList.contains('hidden')) return el;
  }
  return null;
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  lastFocusedElement = document.activeElement;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  if (window.lucide) window.lucide.createIcons();

  const focusable = modal.querySelectorAll(
    'button, [href], input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  if (focusable.length > 0) {
    focusable[0].focus();
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = 'auto';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function openBooking(tier) {
  clearFormError();
  clearFileError();
  const planSelect = document.getElementById('selectedPlan');
  if (tier && planSelect) {
    planSelect.value = tier;
  }
  const form = document.getElementById('intakeForm');
  const success = document.getElementById('formSuccess');
  if (form) form.classList.remove('hidden');
  if (success) success.classList.add('hidden');
  openModal('bookingModal');
}

function switchDeliverableTab(tabIndex) {
  const tabs = [1, 2, 3].map((i) => document.getElementById(`tabContent${i}`));
  const btns = [1, 2, 3].map((i) => document.getElementById(`tabBtn${i}`));

  tabs.forEach((t) => t && t.classList.add('hidden'));
  btns.forEach((b) => {
    if (b) {
      b.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all bg-brand-surface text-slate-400 hover:text-white border border-brand-border';
    }
  });

  const activeTab = tabs[tabIndex - 1];
  const activeBtn = btns[tabIndex - 1];
  if (activeTab) activeTab.classList.remove('hidden');
  if (activeBtn) {
    activeBtn.className = 'px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all bg-brand-accent text-white shadow-glow-accent border border-brand-accent';
  }
  if (window.lucide) window.lucide.createIcons();
}

function toggleFAQ(num) {
  const ans = document.getElementById(`faqAnswer${num}`);
  const icon = document.getElementById(`faqIcon${num}`);
  if (!ans || !icon) return;
  if (ans.classList.contains('hidden')) {
    ans.classList.remove('hidden');
    icon.setAttribute('data-lucide', 'minus');
  } else {
    ans.classList.add('hidden');
    icon.setAttribute('data-lucide', 'plus');
  }
  if (window.lucide) window.lucide.createIcons();
}

function initTurnstile() {
  const meta = document.querySelector('meta[name="turnstile-sitekey"]');
  const sitekey = meta ? (meta.getAttribute('content') || '').trim() : '';
  const container = document.getElementById('turnstileContainer');
  if (!sitekey || !container) return;

  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.async = true;
  script.defer = true;
  script.onload = () => {
    if (window.turnstile && container) {
      turnstileWidgetId = window.turnstile.render(container, {
        sitekey,
        theme: 'dark',
        callback: (token) => {
          turnstileToken = token;
        },
        'expired-callback': () => {
          turnstileToken = '';
        }
      });
    }
  };
  document.head.appendChild(script);
}

async function handleFormSubmit(e) {
  e.preventDefault();
  clearFormError();

  const hp = document.getElementById('hpSecurityCheck');
  if (hp && hp.value.trim() !== '') {
    document.getElementById('intakeForm').classList.add('hidden');
    document.getElementById('formSuccess').classList.remove('hidden');
    return;
  }

  const emailInput = document.getElementById('intakeEmail');
  const companyInput = document.getElementById('intakeCompany');
  const planSelect = document.getElementById('selectedPlan');

  const email = emailInput ? emailInput.value.trim() : '';
  const company = companyInput ? companyInput.value.trim() : '';
  const planName = planSelect ? planSelect.options[planSelect.selectedIndex].text : 'The Deal-Closer Sprint';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showFormError(
      currentLang === 'fr'
        ? 'Veuillez saisir une adresse email professionnelle valide.'
        : 'Please provide a valid work email address.'
    );
    return;
  }

  if (company.length < 2) {
    showFormError(
      currentLang === 'fr'
        ? 'Veuillez indiquer votre entreprise et votre rôle.'
        : 'Please provide your company and role.'
    );
    return;
  }

  const clouds = [];
  if (document.getElementById('infraAws')?.checked) clouds.push('AWS');
  if (document.getElementById('infraGcp')?.checked) clouds.push('GCP');
  if (document.getElementById('infraAzure')?.checked) clouds.push('Azure / Other');

  const leadId = generateReferenceId();
  const submitBtn = document.getElementById('intakeSubmitBtn');
  const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = currentLang === 'fr' ? 'Transmission en cours...' : 'Dispatching to Security Desk...';
  }

  let dispatchSucceeded = false;
  let serverError = '';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch('/.netlify/functions/submit-lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        id: leadId,
        email,
        company,
        plan: planName,
        clouds: clouds.join(', ') || 'Not specified',
        fileName: attachedFile || 'None attached',
        turnstileToken,
        _hp_security_check: hp ? hp.value : ''
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    const data = await response.json().catch(() => ({}));
    if (response.ok && data.ok) {
      dispatchSucceeded = true;
    } else if (data.error) {
      serverError = data.error;
    }
  } catch {
    serverError = currentLang === 'fr'
      ? 'Erreur réseau lors de l\'envoi. Utilisez le bouton email ci-dessous.'
      : 'Network error while dispatching. You can send directly via the email button below.';
  }

  if (window.turnstile && turnstileWidgetId !== null) {
    window.turnstile.reset(turnstileWidgetId);
    turnstileToken = '';
  }

  const receiptId = document.getElementById('receiptId');
  const receiptEmail = document.getElementById('receiptEmail');
  const receiptPlan = document.getElementById('receiptPlan');
  const receiptStatusText = document.getElementById('receiptStatusText');

  if (receiptId) receiptId.textContent = '#' + leadId;
  if (receiptEmail) receiptEmail.textContent = email;
  if (receiptPlan) receiptPlan.textContent = planName.split('(')[0].trim();

  if (receiptStatusText) {
    if (dispatchSucceeded) {
      receiptStatusText.textContent = currentLang === 'fr'
        ? 'Transmis au Desk Sécurité'
        : 'Dispatched to Security Desk';
    } else {
      receiptStatusText.textContent = serverError || (
        currentLang === 'fr'
          ? 'Prêt pour envoi direct par email'
          : 'Ready for direct email dispatch'
      );
    }
  }

  const mailSubject = encodeURIComponent(`[Fora 72h Sprint] Intake Request #${leadId} - ${company}`);
  const mailBody = encodeURIComponent(
    `Hello Fora Technologie Security Team,\n\n` +
    `We are requesting a 72-Hour Security Clearance Sprint.\n\n` +
    `Reference ID: #${leadId}\n` +
    `Work Email: ${email}\n` +
    `Company & Role: ${company}\n` +
    `Selected Plan: ${planName}\n` +
    `Cloud Stack: ${clouds.join(', ') || 'Not specified'}\n` +
    `Questionnaire Filename: ${attachedFile || 'To be shared after MNDA'}\n\n` +
    `Please send the Mutual NDA and secure upload link.\n\n` +
    `Best regards,\n${company}`
  );
  const mailtoBtn = document.getElementById('receiptMailtoBtn');
  if (mailtoBtn) {
    mailtoBtn.href = `mailto:g.reda@foratechnologies.online?subject=${mailSubject}&body=${mailBody}`;
  }

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalBtnHTML;
  }

  document.getElementById('intakeForm').classList.add('hidden');
  document.getElementById('formSuccess').classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function calculateROI() {
  const acvSlider = document.getElementById('acvSlider');
  const dealsSlider = document.getElementById('dealsSlider');
  const rateSlider = document.getElementById('rateSlider');
  if (!acvSlider || !dealsSlider || !rateSlider) return;

  const acv = parseFloat(acvSlider.value);
  const deals = parseFloat(dealsSlider.value);
  const rate = parseFloat(rateSlider.value);

  const formatCurrency = (val) => currentLang === 'fr' ? `${val.toLocaleString()} €` : `$${val.toLocaleString()}`;

  document.getElementById('acvDisplay').innerText = formatCurrency(acv);
  document.getElementById('dealsDisplay').innerText = `${deals} questionnaire${deals > 1 ? 's' : ''}`;
  document.getElementById('rateDisplay').innerText = currentLang === 'fr' ? `${rate} € / h` : `$${rate} / hr`;

  const devHoursSaved = deals * 35;
  const dollarsSaved = devHoursSaved * rate;
  const pipelineProtected = acv * deals;

  const investment = deals <= 2 ? deals * 1500 : 3600;
  const roiRatio = ((dollarsSaved + pipelineProtected * 0.15) / investment).toFixed(1);

  document.getElementById('engSavings').innerText = formatCurrency(dollarsSaved);
  document.getElementById('pipelineProtected').innerText = formatCurrency(pipelineProtected);
  document.getElementById('investmentDisplay').innerText = formatCurrency(investment);

  const hoursText = document.getElementById('hoursReclaimedText');
  if (hoursText) {
    hoursText.innerText = currentLang === 'fr'
      ? `${devHoursSaved} h de dev récupérées`
      : `${devHoursSaved} dev hours reclaimed`;
  }

  document.getElementById('roiMultiple').innerText = currentLang === 'fr'
    ? `${roiRatio}x multiplicateur net`
    : `${roiRatio}x instant multiplier`;
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) window.lucide.createIcons();

  const detection = detectLocale();
  setLanguage(detection.lang);

  if (detection.lang === 'fr') {
    const banner = document.getElementById('localeNoticeBanner');
    if (banner) banner.classList.remove('hidden');
  }

  initTurnstile();

  // Language switchers
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-set-lang')));
  });

  // Locale notice close
  const dismissLocale = document.getElementById('dismissLocaleBannerBtn');
  if (dismissLocale) {
    dismissLocale.addEventListener('click', () => {
      const banner = document.getElementById('localeNoticeBanner');
      if (banner) banner.classList.add('hidden');
    });
  }

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);

  document.querySelectorAll('[data-close-mobile-menu]').forEach((el) => {
    el.addEventListener('click', toggleMobileMenu);
  });

  // Booking triggers
  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBooking(btn.getAttribute('data-open-booking')));
  });

  // Modal open/close triggers
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-open-modal')));
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
  });

  // Deliverable tabs
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchDeliverableTab(parseInt(btn.getAttribute('data-tab'), 10)));
  });

  // FAQ toggles
  document.querySelectorAll('[data-faq]').forEach((btn) => {
    btn.addEventListener('click', () => toggleFAQ(parseInt(btn.getAttribute('data-faq'), 10)));
  });

  // ROI sliders
  ['acvSlider', 'dealsSlider', 'rateSlider'].forEach((id) => {
    const slider = document.getElementById(id);
    if (slider) slider.addEventListener('input', calculateROI);
  });

  // Intake form & file input
  const intakeForm = document.getElementById('intakeForm');
  if (intakeForm) intakeForm.addEventListener('submit', handleFormSubmit);

  const fileInput = document.getElementById('intakeFileInput');
  if (fileInput) {
    fileInput.addEventListener('change', () => handleFileSelected(fileInput));
  }

  // Modal backdrop click & Escape + Tab focus trap
  ['bookingModal', 'ndaModal', 'privacyModal', 'termsModal'].forEach((id) => {
    const modal = document.getElementById(id);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal(id);
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    const openModalEl = getOpenModal();
    if (!openModalEl) return;

    if (e.key === 'Escape') {
      closeModal(openModalEl.id);
      return;
    }

    if (e.key === 'Tab') {
      const focusable = Array.from(
        openModalEl.querySelectorAll(
          'button:not([disabled]), [href], input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
});
