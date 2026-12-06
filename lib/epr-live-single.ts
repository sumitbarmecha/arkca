import type { LiveStream } from "@/lib/epr-live";

/**
 * Copy for the EPR streams that have a single page and no task pages.
 * Based on arkcacorporate.com/service/epr/{stream}/, rephrased with keywords kept.
 *
 * Left out on purpose: the "15,000+ clients" style counters, and the Bulk Waste Generator numeric
 * thresholds (the live text joins them with "and"; confirm against the rules before quoting).
 */

const pibo =
  "Extended Producer Responsibility (EPR) is a policy-based approach to environmental regulation. It holds producers, importers and brand owners (PIBOs) accountable for their products at end of life and for the waste those products create.";
const cpcb =
  "CPCB is the body where EPR registrations take place. Under its rules, PIBOs are expected to register, meet sustainability targets and provide traceable annual audits.";

export const elvStream: LiveStream = {
  image: { src: "/images/epr/elv.jpg", alt: "End-of-life cars and a scooter at a vehicle scrapping yard" },
  whatIsEpr: { heading: "What is EPR?", paragraphs: [pibo, cpcb] },
  whyTitle: "Why EPR for end-of-life vehicles is needed",
  why: [
    { title: "Mandatory environmental compliance", text: "Required under the ELV and waste management regulations." },
    { title: "Lawful manufacturing continuity", text: "Essential for vehicle manufacturing and importing to stay lawful." },
    { title: "Pollution control", text: "Supports the safe disposal of hazardous automotive waste." },
    { title: "Recycling responsibility", text: "Promotes sustainable recycling and recovery of materials." },
    { title: "Penalty avoidance", text: "Helps you avoid fines, suspension and compliance action." },
    { title: "Brand sustainability", text: "Shows environmental responsibility and builds public trust." },
    { title: "Government reporting", text: "Supports accurate compliance reporting to the authorities." },
    { title: "Circular economy", text: "Encourages the reuse of materials and efficient use of resources." },
  ],
};

export const swmStream: LiveStream = {
  image: { src: "/images/epr/solid-waste.jpg", alt: "Colour-coded segregated waste bins on a commercial campus" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is a widely used waste management and environmental approach. It makes every stakeholder in a product's supply chain, including producers, importers and brand owners (PIBOs), responsible for waste management and recycling.",
      "In India, CPCB enforces EPR compliance. From 2026, Extended Bulk Waste Generator Responsibility (EBWGR) applies under the Solid Waste Management Rules, 2016.",
    ],
  },
  whyTitle: "Why EPR for solid waste management is needed",
  why: [
    { title: "Mandatory regulatory compliance", text: "Required under the Solid Waste Management Rules." },
    { title: "Environmental protection", text: "Reduces pollution through scientific waste disposal." },
    { title: "Recycling and recovery", text: "Promotes segregation, recycling and material recovery." },
    { title: "Penalty risk prevention", text: "Helps you avoid fines, notices and enforcement action." },
    { title: "Municipal compliance", text: "Aligns your operations with local body requirements." },
    { title: "Sustainability reporting", text: "Strengthens your ESG and environmental disclosures." },
    { title: "Waste traceability", text: "Allows transparent monitoring of how waste is handled." },
    { title: "Business continuity", text: "Prevents operational disruption caused by non-compliance." },
  ],
};

export const nonFerrousStream: LiveStream = {
  image: { src: "/images/epr/non-ferrous-metal.jpg", alt: "Aluminium, copper and zinc scrap sorted in bins at a recycling yard" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is a global waste management and environmental strategy. It makes every stakeholder in the production cycle, including producers, importers, brand owners, recyclers and bulk consumers, responsible for waste management and recycling.",
      "In India, CPCB enforces EPR compliance under the Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016. The amended rules set EPR requirements for non-ferrous metal scrap, which take effect from 1 April 2026.",
    ],
  },
  whyTitle: "Why EPR for non-ferrous metal is needed",
  why: [
    { title: "Mandatory environmental compliance", text: "Required under the applicable waste management regulations." },
    { title: "Recycling target fulfilment", text: "Helps you meet the prescribed material recovery targets." },
    { title: "Pollution control", text: "Prevents the hazardous disposal of metal scrap." },
    { title: "Import authorisation support", text: "Supports regulatory compliance for metal importers." },
    { title: "Penalty risk prevention", text: "Helps you avoid fines, suspension and compliance notices." },
    { title: "Sustainability reporting", text: "Strengthens your ESG and environmental disclosures." },
    { title: "Circular economy", text: "Encourages reuse and responsible resource recovery." },
    { title: "Business continuity", text: "Keeps manufacturing running without interruption." },
  ],
};

export const packagingStream: LiveStream = {
  image: { src: "/images/epr/packaging.jpg", alt: "Packaged products beside a bale of flattened packaging at a materials recovery facility" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is the obligation of manufacturers and producers to manage the waste created across their products' life cycle.",
      "It brings producers, importers and brand owners (PIBOs), recyclers and bulk consumers into the work of managing, collecting, recycling and disposing of that waste. The aim is to reduce environmental impact, encourage responsible waste management and support a circular economy.",
    ],
  },
  whyTitle: "Why EPR for packaging and sanitary waste is needed",
  why: [
    { title: "Mandatory regulatory compliance", text: "Required under the Plastic Waste Management Rules and related guidelines." },
    { title: "Recycling target fulfilment", text: "Helps you meet the government-prescribed recovery obligations." },
    { title: "Pollution control", text: "Reduces the environmental impact of plastic and sanitary waste." },
    { title: "Brand sustainability", text: "Shows environmental responsibility and your ESG commitment." },
    { title: "Penalty risk prevention", text: "Helps you avoid fines, suspension and enforcement action." },
    { title: "Market authorisation support", text: "Necessary for the lawful sale of packaged goods." },
    { title: "Waste traceability", text: "Allows transparent tracking of waste collection and recycling." },
    { title: "Business continuity", text: "Keeps manufacturing and distribution running without interruption." },
  ],
};

export const cdStream: LiveStream = {
  image: { src: "/images/epr/construction-demolition.jpg", alt: "Sorted concrete, bricks, soil and steel rebar at a construction waste site" },
  whatIsEpr: {
    heading: "What is EPR?",
    paragraphs: [
      "Extended Producer Responsibility (EPR) is a strategy that makes producers and manufacturers responsible for the waste they generate. It increasingly covers the whole supply chain, including what happens after customer use.",
      "EPR calls for the responsible management, collection, recycling and disposal of waste, in cooperation with collection centres, recyclers and local government bodies. The aim is to reduce environmental impact, encourage responsible waste management and support a circular economy.",
    ],
  },
  whyTitle: "Why EPR for construction and demolition is needed",
  why: [
    { title: "Mandatory environmental compliance", text: "Required under the C&D waste management rules." },
    { title: "Sustainable waste handling", text: "Promotes recycling and scientific disposal of debris." },
    { title: "Regulatory risk prevention", text: "Helps you avoid penalties, project stoppage and legal notices." },
    { title: "Project approval support", text: "Necessary for environmental and municipal clearances." },
    { title: "Recycling target fulfilment", text: "Keeps you within the prescribed waste recovery targets." },
    { title: "Urban pollution reduction", text: "Prevents illegal dumping and environmental hazards." },
    { title: "Green building advantage", text: "Supports sustainable, eco-friendly project certification." },
    { title: "Sustainability compliance", text: "Strengthens corporate ESG and environmental reporting." },
  ],
};
