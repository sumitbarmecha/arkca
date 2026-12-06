export type BlogFaq = { question: string; answer: string };

/**
 * FAQs per blog, keyed by slug. Each answer is drawn from the matching article and
 * rephrased in plain, search-friendly language. Add or edit entries here; the article
 * page renders them as an accordion and as FAQPage structured data.
 */
export const blogFaqs: Record<string, BlogFaq[]> = {
  "cpcb-certificate-registration-online-a-complete-guide-to-all-9-epr-categories-in-india": [
    {
      question: "Who needs a CPCB certificate in India?",
      answer:
        "Producers, importers, brand owners and recyclers or waste processors covered by the applicable EPR rules. That includes manufacturers, packaging makers, importers of regulated goods, FMCG and e-commerce brands, private-label sellers, and authorised recyclers. Each waste category defines these roles a little differently, so check your own business activity first.",
    },
    {
      question: "What are the 9 EPR categories covered under CPCB compliance?",
      answer:
        "Plastic waste, e-waste, battery waste, waste tyre, used oil, end-of-life vehicles (ELV), solid waste management, non-ferrous scrap metal, and construction and demolition (C&D) waste. Every category runs under its own rules, with its own targets and filing requirements.",
    },
    {
      question: "What are my main obligations after CPCB registration?",
      answer:
        "You need to meet your collection and recycling targets before the deadline, work only with CPCB-registered collection agents, refurbishers and recyclers, collect your certificates from those recyclers, keep a traceable record of recycling proof, and file your annual returns on the CPCB EPR portal.",
    },
    {
      question: "What are the four plastic packaging categories under EPR?",
      answer:
        "Category I is rigid plastic packaging, Category II is flexible plastic packaging, Category III is multilayered plastic packaging (MLP), and Category IV is compostable plastic packaging. They are set out in the Plastic Waste Management Rules 2016, and picking the right one matters for your targets.",
    },
    {
      question: "Can ARKCA Corporate help with CPCB certificate registration online?",
      answer:
        "Yes. ARKCA Corporate helps you work out whether EPR applies to you, identify the correct waste category, prepare documents and complete your CPCB registration. We also support EPR certification and return filing afterwards.",
    },
  ],

  "navigating-cpcb-compliance-common-pitfalls-in-plastic-waste-management-and-how-to-avoid-them": [
    {
      question: "What are the most common EPR plastic waste compliance mistakes?",
      answer:
        "Misclassifying packaging into the wrong category, getting post-consumer and pre-consumer waste mixed up, reporting wrong base-year volumes, and missing return deadlines. Most of these come from record-keeping slips, not intent, but they can still lead to flagged filings and audits.",
    },
    {
      question: "Does paying Environmental Compensation clear my EPR targets?",
      answer:
        "No. Environmental Compensation (EC) is charged per tonne for unmet targets or late reporting, but paying it does not cancel your recycling obligation. The pending target carries forward to later years, on top of the fine.",
    },
    {
      question: "Can my EPR registration be cancelled for non-compliance?",
      answer:
        "Yes. Repeated non-compliance or wrong documentation can lead to suspension or cancellation of your registration. That can stop your operations and sales in India, and large retailers and e-commerce platforms may ask for proof of compliance before onboarding you.",
    },
    {
      question: "How do I check that an EPR credit is genuine?",
      answer:
        "Buy credits only from CPCB-registered Plastic Waste Processors, and confirm their registration is active for the exact plastic category you need. Also check the processor's declared capacity on the CPCB portal so you do not end up with duplicate or invalid certificates.",
    },
    {
      question: "How long should I keep my EPR records?",
      answer:
        "Keep purchase orders, invoices, credit transfer certificates and portal acknowledgments for at least 3 to 5 years so you are ready for an audit. Your portal data should also line up with your financial and GST records.",
    },
  ],

  "non-ferrous-metal-epr-registration-fees-2026-cpcb-fee-structure-explained": [
    {
      question: "Who must register under non-ferrous metal EPR?",
      answer:
        "Five types of entities: manufacturers, producers, collection agents, refurbishers and recyclers of non-ferrous metals such as aluminium, copper, zinc and their alloys. If you operate in more than one of these roles, you need a separate registration for each.",
    },
    {
      question: "What is the capacity increase amendment fee?",
      answer:
        "If your business grows beyond the capacity it was registered for, CPCB charges an amendment fee of 10% of the applicable registration fee. It is worth building into your expansion budget.",
    },
    {
      question: "What is the Annual Compliance Fee (ACF) for non-ferrous metals?",
      answer:
        "The ACF is paid when you file your annual return. It covers portal maintenance, compliance monitoring, institutional and administrative costs, data analytics and audit fees, and it is calculated with a WPI-linked formula from the CPCB fee notice.",
    },
    {
      question: "How do I work out my non-ferrous metal EPR registration fee?",
      answer:
        "First identify every category that applies to your business, because each one carries its own fee. Then track the capacity you handle to confirm your capacity slab, and calculate the fee for that slab.",
    },
    {
      question: "Can ARKCA help me choose the right category and slab?",
      answer:
        "Yes. We assess your business activities to find the applicable registration categories, help you understand the right capacity slab and additional charges, and support documentation, filing and regulatory coordination.",
    },
  ],

  "importing-into-india-in-2026-heres-what-your-compliance-checklist-should-include": [
    {
      question: "What changes for importers under the FEMA Export-Import Regulations, 2026?",
      answer:
        "The RBI's new regulations take effect from 1 October 2026. Importers need to pay closer attention to transaction monitoring, payment timelines and coordination with their Authorised Dealer (AD) bank, so payments, documents and outstanding transactions stay in order.",
    },
    {
      question: "What should be on an import compliance checklist for 2026?",
      answer:
        "Check your payment deadlines, keep IDPMS records reconciled, review advance remittances, document third-party payments, assess set-off options, and revisit your existing import transactions.",
    },
    {
      question: "Is there a simpler way to close small import transactions?",
      answer:
        "For eligible import transactions of up to ₹10 lakh per Bill of Entry or service invoice, declaration-based closure under IDPMS is permitted, subject to applicable conditions. Your Bills of Entry, supplier invoices and bank payment records should still match.",
    },
    {
      question: "What if I need more time to pay an overseas supplier?",
      answer:
        "Check that your payments are made within the period set in the contract. If you need an extension, speak to your AD bank and review the requirements that apply.",
    },
    {
      question: "Which registrations can ARKCA help importers with?",
      answer:
        "ARKCA Corporate supports importers with IEC registration, BIS certification, LMPC registration and EPR compliance. Requirements depend on your product, business activity and the rules that apply.",
    },
  ],

  "recycled-plastic-content-in-packaging-in-2026-new-epr-rules-and-how-brands-can-comply": [
    {
      question: "What do the Plastic Waste Management (Amendment) Rules, 2026 require?",
      answer:
        "They bring in mandatory recycled-content targets for plastic packaging Categories I to III and extend reuse obligations for rigid packaging. Producers, importers and brand owners (PIBOs) need procurement, supplier paperwork and EPR reporting to work together.",
    },
    {
      question: "How do I calculate recycled plastic content in my packaging?",
      answer:
        "Divide the weight of recycled plastic used by the total plastic packaging weight and multiply by 100. For example, if 200 kg of packaging contains 40 kg of recycled plastic, the recycled content is 20%. Follow the regulatory method and back your claims with documents.",
    },
    {
      question: "What records should I keep to prove recycled content?",
      answer:
        "Keep purchase invoices, supplier declarations, packaging weights and your recycled-content calculations together in one place. That makes audits and verification much easier.",
    },
    {
      question: "Do I need QR codes or barcodes on packaging?",
      answer:
        "The new rules stress traceability and recycled-content verification. Keep clear records and use QR codes or barcodes wherever they are required, so regulators can track your packaging materials.",
    },
    {
      question: "Can ARKCA help with EPR plastic registration online?",
      answer:
        "Yes. ARKCA Corporate supports EPR for plastic waste, including registration, documentation and ongoing compliance, so you can plan around your recycled-content targets.",
    },
  ],

  "plastic-waste-epr-registration-online-complete-cpcb-guide-for-pibos-in-2026": [
    {
      question: "What is plastic waste EPR registration?",
      answer:
        "Extended Producer Responsibility (EPR) makes businesses responsible for managing the plastic packaging linked to their products. Eligible businesses have to meet recycling, reuse and other prescribed targets, and register through the CPCB's online system.",
    },
    {
      question: "Who needs EPR plastic registration?",
      answer:
        "Producers who make plastic packaging or packaged products, importers of goods in plastic packaging, and brand owners who sell under their own brand in plastic packaging. Your exact obligations depend on your category, packaging type and the rules in force.",
    },
    {
      question: "What documents do I need for plastic EPR registration?",
      answer:
        "Usually your PAN and business registration documents, GST certificate and CIN where applicable, details of your authorised person, details of the plastic packaging you place on the market, category-wise quantities with supporting records, and any other declarations the portal asks for.",
    },
    {
      question: "How do I apply for EPR plastic registration online?",
      answer:
        "Identify whether you are a producer, importer or brand owner, gather your records, open the CPCB online registration system, fill in accurate details, review everything before you submit, and then track the application and answer any queries. Timelines vary by category.",
    },
    {
      question: "What happens after I get my EPR certificate?",
      answer:
        "Your responsibilities continue. Track packaging quantities and targets, work with eligible recycling partners, keep invoices and certificates, file annual returns on time, and watch for rule changes and portal notifications.",
    },
  ],

  "common-epr-mistakes-to-avoid": [
    {
      question: "What are the most common mistakes when filing EPR on the portal?",
      answer:
        "Selecting the wrong waste category, entering incorrect or incomplete quantity data, uploading incomplete documents, and working with recyclers whose registration you have not verified.",
    },
    {
      question: "Why does choosing the right EPR waste category matter?",
      answer:
        "Each waste stream has its own EPR framework and reporting rules. The wrong category can affect your registration details and everything that follows, so make sure your products, materials and activities match the category you select.",
    },
    {
      question: "How can I avoid quantity data errors in EPR filing?",
      answer:
        "Back your portal figures with real business records, and keep production, import, sales and waste data consistent across all your compliance documents.",
    },
    {
      question: "Do I have to use a registered recycler?",
      answer:
        "Depending on the waste category, EPR fulfilment can involve registered recyclers or other authorised entities. For e-waste, CPCB's system requires producers to fulfil EPR through registered recyclers, so always verify registration and credentials first.",
    },
    {
      question: "What is the Common EPR Portal?",
      answer:
        "It is now the central platform for EPR-related processes. CPCB asks users to verify their migrated data and use the new portal for updates.",
    },
  ],

  "got-iec-you-may-still-be-missing-this-export-compliance-step": [
    {
      question: "What is an Import Export Code (IEC)?",
      answer:
        "An IEC is a unique identification number issued by the Directorate General of Foreign Trade (DGFT) to businesses engaged in import and export. For activities where it is required, it is a key requirement for international trade and for accessing benefits under India's foreign trade framework.",
    },
    {
      question: "Is an IEC enough to start exporting from India?",
      answer:
        "Not always. An IEC identifies your business for international trade, but depending on what you export you may also need an RCMC from the relevant Export Promotion Council or commodity board.",
    },
    {
      question: "What is an RCMC?",
      answer:
        "A Registration-Cum-Membership Certificate (RCMC) is issued by the Export Promotion Council or commodity board that covers your product. It links your export activity with that body and can matter when you apply for certain export benefits, schemes or services.",
    },
    {
      question: "Which Export Promotion Council should I join?",
      answer:
        "That depends on your product. Examples include APEDA for agricultural and processed foods, Spices Board for spices, EEPC India for engineering goods, MPEDA for marine products, PLEX for plastics, GJEPC for gems and jewellery, and APEC for apparel.",
    },
    {
      question: "Can ARKCA Corporate help with IEC and RCMC?",
      answer:
        "Yes. ARKCA helps with IEC registration and compliance as well as RCMC assistance, including identifying the right Export Promotion Council, preparing documents and completing the application.",
    },
  ],

  "bis-certification-what-every-manufacturer-needs-to-know-before-selling-in-india": [
    {
      question: "What is BIS certification and why does it matter?",
      answer:
        "The Bureau of Indian Standards (BIS) is India's national standards body. Its certification shows that a product meets the required quality, safety and reliability standards, which helps a manufacturer meet market requirements and build credibility.",
    },
    {
      question: "How do I know if my product needs a BIS certificate?",
      answer:
        "Start with the basics: the product type, its specifications and its intended use. A detailed product description makes it much easier to see which requirements apply.",
    },
    {
      question: "What is the process to get a BIS certificate?",
      answer:
        "Identify the Indian Standard (IS) code for your product, complete product testing, prepare your documentation, go through a factory assessment or inspection where it applies, and receive certification once BIS clears the assessment.",
    },
    {
      question: "What documents are needed for BIS certification?",
      answer:
        "Typically test reports, product details, supplier details, and machinery and equipment licences. BIS checks these against supporting information, and may also visit the facility and test products itself.",
    },
    {
      question: "How can ARKCA Corporate help with BIS certification?",
      answer:
        "We help you understand the applicable BIS requirements, organise documents, coordinate with testing facilities and support the application, so you can cut down delays and paperwork gaps.",
    },
  ],

  "the-msme-digital-divide-why-small-recyclers-struggle-on-epr-portals-and-practical-fixes": [
    {
      question: "What is the Common EPR portal?",
      answer:
        "In 2026 CPCB introduced a Common EPR portal as a single platform for all EPR categories. With one sign-on, businesses can reach their waste management obligations across categories.",
    },
    {
      question: "Why are MSMEs struggling with the new EPR portal?",
      answer:
        "Old registration data had to be migrated, and many companies found mismatched or incomplete credentials. Redoing the single sign-on takes time, while limited digital skills and infrastructure make it harder to keep up with deadlines.",
    },
    {
      question: "How are EPR targets calculated?",
      answer:
        "For plastic and e-waste EPR, targets depend on the quantities you produce and place on the market, your historical sales data, GST invoices and similar records. Weak record-keeping makes it hard to show evidence, which can lead to notices and penalties.",
    },
    {
      question: "What practical steps can small businesses take?",
      answer:
        "Use simple digital tools such as QR codes and barcodes for traceability, keep a basic dashboard for GST details, invoices, packaging data and certificates, and work with an EPR expert for compliance data management.",
    },
    {
      question: "Does ARKCA support EPR registration across all waste categories?",
      answer:
        "Yes. ARKCA Corporate offers personalised consultation on EPR registration across waste categories, along with documentation, annual return filing and credit transfer guidance.",
    },
  ],

  "cpcb-extended-epr-return-deadlines-for-battery-e-waste-heres-why": [
    {
      question: "What is the new deadline for the e-waste EPR annual return for FY 2025–26?",
      answer:
        "CPCB extended it to 30 September 2026 under Rule 9A of the E-Waste (Management) Amendment Rules, 2026. The notice was published on 27 August 2026.",
    },
    {
      question: "What is the new deadline for the battery EPR annual return for FY 2025–26?",
      answer:
        "CPCB extended it to 30 November 2026 under sub-rule 6 of Rule 14 of the Battery Waste Management (Amendment) Rules, 2023, in a notice also published on 27 August 2026.",
    },
    {
      question: "Why did CPCB extend the EPR return deadlines?",
      answer:
        "CPCB pointed to operational and technical challenges that stopped many businesses from submitting their compliance data on time.",
    },
    {
      question: "What commonly goes wrong in EPR annual return filing?",
      answer:
        "Gaps in data collection, reporting errors from those gaps, and portal rejections. Returns are often rejected because of wrong business details, GST mistakes or category selection errors carried over from registration.",
    },
    {
      question: "Can a mismatch between reported and actual data cause problems?",
      answer:
        "Yes. A mismatch is treated as non-compliance and can trigger investigations, which add cost and hurt your brand image.",
    },
  ],

  "demystifying-scope-3-emissions-how-small-everyday-choices-can-cut-your-personal-carbon-footprint": [
    {
      question: "What are Scope 3 emissions?",
      answer:
        "Scope 3 emissions are the indirect emissions produced across market activity, such as purchased goods, transport, waste and the use of products. They sit outside a company's own operations.",
    },
    {
      question: "How do everyday choices create Scope 3 emissions?",
      answer:
        "The food you buy, the products you use and the way you travel all add up. Buying clothes, electronics or furniture raises demand for production, online orders add transport, packaged food adds waste, and old appliances use more electricity.",
    },
    {
      question: "How can I reduce my personal carbon footprint?",
      answer:
        "Buy more organic food, save energy at home, travel wisely with public transport, EVs or carpooling, and cut water waste by fixing leaks, closing taps and collecting rainwater.",
    },
    {
      question: "Do small changes at home really matter?",
      answer:
        "Yes. Consumption decisions influence emissions across the whole value chain, so starting with one small change can add up to a lower household footprint.",
    },
  ],

  "extended-producer-responsibility-epr-business-compliance-what-every-brand-needs-to-know": [
    {
      question: "What is Extended Producer Responsibility (EPR)?",
      answer:
        "EPR refers to the regulations that hold manufacturers, producers, brand owners and importers responsible for the waste their products generate.",
    },
    {
      question: "Why should a business run a waste assessment first?",
      answer:
        "A simple waste audit shows what kind of waste you generate and where the gaps in your production are. It also helps you plan a circular economy approach and meet recycling targets better.",
    },
    {
      question: "How are packaging categories handled under the 2026 sustainable packaging rules?",
      answer:
        "Packaging is classified into different categories, each with specific disposal and recycling requirements based on its type and use.",
    },
    {
      question: "How can EPR compliance help a business grow?",
      answer:
        "Treated as more than paperwork, it builds customer trust and brand value, supports ESG goals, strengthens investor confidence and makes day-to-day operations smoother.",
    },
  ],

  "e-waste-battery-recycling-2-0-recovering-critical-minerals-for-a-green-future": [
    {
      question: "Why shouldn't old batteries and electronics go in regular trash?",
      answer:
        "Improper disposal wastes rare raw materials, releases toxins into ecosystems and adds to greenhouse gas levels. Old devices should go to certified e-waste centres instead.",
    },
    {
      question: "What critical materials can be recovered from e-waste and batteries?",
      answer:
        "Palladium, copper, lithium, cobalt and rare earth elements, along with gold and silver. Recovering them reduces the need for fresh mining.",
    },
    {
      question: "What is urban mining?",
      answer:
        "Urban mining is the extraction and purification of precious materials from discarded products. It supports the circular economy and turns waste into a usable resource.",
    },
    {
      question: "How does domestic e-waste recycling help businesses?",
      answer:
        "Recycling at home cuts import dependency and reduces costs. The UK company DEScycle, for instance, recovers gold, silver, copper and palladium from old mobiles and laptops.",
    },
  ],

  "why-businesses-are-facing-notices-for-poor-waste-management": [
    {
      question: "Why do businesses receive notices even after EPR registration?",
      answer:
        "Registration is only the start. Companies get notices when they miss audit deadlines or reports that should follow registration.",
    },
    {
      question: "What are the consequences of delayed compliance?",
      answer:
        "Long-term legal issues, fines and penalties, loss of brand value and customer trust, operational barriers and revenue losses.",
    },
    {
      question: "What challenges slow down EPR compliance?",
      answer:
        "Limited knowledge of CPCB's EPR rules, incomplete registration documents, gaps in real-time audits and weak digital infrastructure.",
    },
    {
      question: "How can PIBOs avoid notices for poor waste management?",
      answer:
        "Automate compliance tracking where you can, work with an EPR consultancy for simpler registration, and keep your compliance system flexible enough to follow regulatory changes.",
    },
  ],

  "waiting-for-your-epr-certificate-heres-what-you-need-to-know": [
    {
      question: "How long does it take to get an EPR certificate?",
      answer:
        "There is no fixed timeline. It depends on the waste category, the quality of your application and the review carried out by the authority.",
    },
    {
      question: "What causes delays in EPR certificate approval?",
      answer:
        "Usually the application itself: missing documents, incorrect information, profile mismatches or queries raised by the regulator. These are often preventable with careful preparation.",
    },
    {
      question: "Can I speed up my EPR certificate?",
      answer:
        "You cannot control the authority's review time, but you can submit a complete and accurate application the first time and respond to queries quickly.",
    },
    {
      question: "When should I start the EPR registration process?",
      answer:
        "Early. Starting only when a deadline is close leaves no room to fix even a small correction, which can disrupt plans or regulatory filings.",
    },
  ],

  "the-business-value-of-sustainable-packaging": [
    {
      question: "Is sustainable packaging good for business?",
      answer:
        "Yes. It can lower material and shipping costs, make EPR and plastic waste rules easier to meet, build customer trust, improve brand image and attract investors and partners.",
    },
    {
      question: "How does sustainable packaging save money?",
      answer:
        "Using less material, lighter packaging and recyclable options lowers raw material and shipping costs over time, and less production waste improves efficiency.",
    },
    {
      question: "How does sustainable packaging help with EPR compliance?",
      answer:
        "With stricter EPR and plastic waste rules, sustainable packaging makes it easier to stay compliant and avoid last-minute scrambling or penalties.",
    },
    {
      question: "Why are customers and investors paying attention to packaging?",
      answer:
        "Packaging is one of the most visible parts of a product. Buyers check what it is packed in, customers ask sharper questions, and investors look at how a company handles its environmental footprint.",
    },
  ],
};
