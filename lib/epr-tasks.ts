import type { FaqEntry } from "@/components/home/FaqExplorer";
import { taskHref, type EprStream, type TaskKey } from "@/lib/epr";
import { liveTask } from "@/lib/epr-live";
import { consultationHref } from "@/lib/navigation";

/**
 * Template content for the five task pages under each EPR stream
 * (registration, compliance, credit transfer, legal issues, surrender).
 *
 * Wording is deliberately general. It describes how the work is handled, not fees, timelines
 * or legal outcomes, because none of those are confirmed. The stream-specific sentence comes
 * from `stream.tasks[key]`, which is the client's own text from the live site.
 */

export type TaskContent = {
  key: TaskKey;
  label: string;
  /** Short verb phrase for buttons, e.g. "Start registration". */
  cta: string;
  tagline: string;
  /** Heading for the "what's covered" list. */
  coversTitle: string;
  covers: string[];
  steps: { title: string; text: string }[];
  /** Who should read this page. */
  forWho: string[];
};

export const taskContent: Record<TaskKey, TaskContent> = {
  registration: {
    key: "registration",
    label: "Registration",
    cta: "Start registration",
    tagline: "Get registered correctly the first time",
    coversTitle: "What registration covers",
    covers: [
      "Checking whether and how the rules apply to your business",
      "Preparing the business, product and category details the application needs",
      "Filing the application on the official portal",
      "Answering queries from the authority until the registration is issued",
    ],
    steps: [
      { title: "Eligibility check", text: "We confirm your role, your category and which registration route applies." },
      { title: "Documents and declarations", text: "You get a checklist for your case, and we review each document before filing." },
      { title: "Application on the portal", text: "We prepare and submit the application with the details declared by category." },
      { title: "Follow-up to approval", text: "We handle queries and corrections, then hand over the registration with a filing calendar." },
    ],
    forWho: ["New producers, importers and brand owners", "Businesses adding a new category", "Companies whose registration needs correction or renewal"],
  },
  compliance: {
    key: "compliance",
    label: "Compliance",
    cta: "Plan my compliance",
    tagline: "Targets, returns and records that hold up",
    coversTitle: "What compliance covers",
    covers: [
      "Working out your annual obligations from the quantities you placed on the market",
      "Keeping the sales and purchase records the authority can ask for",
      "Meeting targets through the routes the rules allow",
      "Filing annual returns on the portal before the deadline",
    ],
    steps: [
      { title: "Work out your obligation", text: "We read your data against the rules to arrive at what you are expected to meet." },
      { title: "Organise your records", text: "We set up a simple way to keep invoices and quantities audit-ready through the year." },
      { title: "Meet the target", text: "We plan how the target is met, including any certificates or credits needed." },
      { title: "File on time", text: "We prepare and file the annual return, and keep the next deadline on your calendar." },
    ],
    forWho: ["Registered businesses with annual targets", "Teams without a dedicated compliance person", "Businesses preparing for an audit or verification"],
  },
  "credit-transfer": {
    key: "credit-transfer",
    label: "Credit transfer",
    cta: "Plan a credit transfer",
    tagline: "Buy and transfer credits without the guesswork",
    coversTitle: "What credit transfer covers",
    covers: [
      "Confirming how many credits your target needs, by category",
      "Finding registered recyclers or processors with eligible certificates",
      "Completing the transfer on the official portal",
      "Reconciling the credits against your target before you file",
    ],
    steps: [
      { title: "Confirm the requirement", text: "We start from your target so you buy only what you need, in the right category." },
      { title: "Match with eligible supply", text: "We help you connect with registered counterparties that hold valid certificates." },
      { title: "Transfer on the portal", text: "We guide the transfer, check the details and keep the records." },
      { title: "Reconcile and report", text: "We tie the transferred credits back to your target and annual return." },
    ],
    forWho: ["Producers who need credits to meet a target", "Recyclers and processors who generate certificates", "Businesses reconciling credits before filing"],
  },
  "legal-issues": {
    key: "legal-issues",
    label: "Legal issues",
    cta: "Talk about a notice",
    tagline: "Calm, practical help when something goes wrong",
    coversTitle: "What legal support covers",
    covers: [
      "Reading notices, show-cause letters and portal remarks",
      "Reviewing your returns, declarations and records for gaps",
      "Preparing responses and supporting documents for the authority",
      "Putting in place steps so the same issue does not repeat",
    ],
    steps: [
      { title: "Review the issue", text: "We read the notice or remark and your records to understand what is being asked." },
      { title: "Find the gap", text: "We check declarations, returns and supporting documents against the rules." },
      { title: "Respond properly", text: "We prepare the response and documents and help you submit them within the stated time." },
      { title: "Prevent a repeat", text: "We tighten the process so the next filing is cleaner." },
    ],
    forWho: ["Businesses that received a notice", "Teams that spotted a wrong declaration", "Companies with missed targets or returns"],
  },
  surrender: {
    key: "surrender",
    label: "Surrender",
    cta: "Plan a surrender",
    tagline: "Close or restructure without loose ends",
    coversTitle: "What surrender covers",
    covers: [
      "Checking pending targets, returns and any compensation",
      "Clearing what is outstanding so the application is not held up",
      "Applying for amendment or surrender on the official portal",
      "Confirming the outcome and keeping the closure records",
    ],
    steps: [
      { title: "Check what is pending", text: "We list unfinished targets, returns and dues against your registration." },
      { title: "Clear the position", text: "We help you settle each item so there is nothing left to question." },
      { title: "Apply on the portal", text: "We file the amendment or surrender application with the supporting papers." },
      { title: "Confirm and archive", text: "We confirm the outcome and give you a closure file for your records." },
    ],
    forWho: ["Businesses winding up or restructuring", "Companies that stopped the regulated activity", "Businesses changing entity or registration details"],
  },
};

export const taskOrder: TaskKey[] = ["registration", "compliance", "credit-transfer", "legal-issues", "surrender"];

/** Resolve the URL slug of a task page (handles "compliance" vs "compliances"). */
export function taskFromSlug(stream: EprStream, slug: string): TaskKey | undefined {
  return taskOrder.find((k) => taskHref(stream, k) === `/service/epr/${stream.slug}/${slug}/`);
}

export function taskSlug(stream: EprStream, key: TaskKey): string {
  return key === "compliance" ? (stream.complianceSlug ?? "compliance") : key;
}

/** FAQs for one task page: task-specific questions first, then a few shared ones. */
export function taskFaqs(stream: EprStream, key: TaskKey): FaqEntry[] {
  const n = stream.name.toLowerCase();
  const N = stream.name;
  const book = { label: "Book a consultation", href: consultationHref };
  const docsLine = stream.documents?.length
    ? ` Common examples include ${stream.documents.slice(0, 4).join(", ").toLowerCase()}.`
    : "";

  const specific: Record<TaskKey, FaqEntry[]> = {
    registration: [
      { topic: "Basics", question: `Who needs ${n} EPR registration?`, answer: `Eligible producers, importers, brand owners and manufacturers that fall under the ${stream.rules}. Whether you are covered depends on your role and category, which we confirm in a short consultation.`, link: book },
      { topic: "Documents", question: `Which documents are needed for ${n} EPR registration?`, answer: `The list depends on your role and category, and you receive a checklist for your own case before anything is filed.${docsLine}` },
      { topic: "Process", question: `Which authority issues the ${n} registration?`, answer: `${stream.authority}. We prepare and file the application on the official portal and follow it up for you.` },
      { topic: "Process", question: "Can ARKCA file the application on my behalf?", answer: "Yes. We review your documents, prepare the declarations, submit the application and respond to queries from the authority." },
      { topic: "Process", question: "What happens after the registration is issued?", answer: "Registration usually brings ongoing duties such as annual targets and returns. We hand over a filing calendar so nothing is missed." },
      { topic: "Basics", question: "Can I add a category or correct details later?", answer: "Changes are usually possible through an amendment on the portal. Tell us what changed and we will confirm the route." },
    ],
    compliance: [
      { topic: "Basics", question: `What does ${n} EPR compliance involve?`, answer: `It covers working out your annual obligation, meeting the target, keeping records, and filing the annual return with ${stream.authority}.`, link: book },
      { topic: "Targets", question: "How is my annual target decided?", answer: "Targets generally follow the quantity you placed on the market in the previous financial year and the category you are registered under. We calculate it from your own data." },
      { topic: "Records", question: "What records should I keep through the year?", answer: "Keep invoices, purchase and sales data, and the supporting documents behind each declaration, so they are ready if the authority asks for verification." },
      { topic: "Process", question: "Do you file the annual return for me?", answer: "Yes. We prepare the return from your data, review it with you, file it on the portal and keep the next deadline on your calendar." },
      { topic: "Process", question: "What if my data is incomplete or messy?", answer: "That is common. We help you clean up and organise the numbers first so the return reflects reality." },
      { topic: "Risk", question: "What happens if a deadline is missed?", answer: "Missed returns or targets can lead to action by the authority. If you are already late, talk to us early so we can help you set it right." },
    ],
    "credit-transfer": [
      { topic: "Basics", question: `How do ${n} EPR credits work?`, answer: "Registered recyclers or processors generate EPR certificates on the official portal. Producers acquire those certificates to meet their annual targets. Credits are category-specific and traceable.", link: book },
      { topic: "Basics", question: "Can credits be double-counted?", answer: "No. Credits are tracked on the portal so each certificate can only be used once, which is why the transfer details must match your records." },
      { topic: "Process", question: "How do I know how many credits I need?", answer: "We start from your annual target and category, then work out the quantity you need to cover." },
      { topic: "Process", question: "Can you help me find a registered counterparty?", answer: "We help you connect with registered recyclers or processors that hold valid certificates, and we check the details before the transfer." },
      { topic: "Process", question: "What do I need to do after the transfer?", answer: "Reconcile the transferred credits against your target and reflect them correctly in your annual return. We do this alongside you." },
      { topic: "Risk", question: "Can I use credits from a different category?", answer: "Credits are category-specific, so they should match the category of your obligation. We confirm this before any transfer." },
    ],
    "legal-issues": [
      { topic: "Basics", question: `What kind of ${n} EPR issues can you help with?`, answer: "Notices and show-cause letters, wrong category declarations, misreporting, missed targets or returns, and remarks raised on the portal.", link: book },
      { topic: "Process", question: "I received a notice. What should I do first?", answer: "Do not ignore it. Share the notice with us along with your registration and recent returns, and we will tell you what is being asked and how to respond." },
      { topic: "Risk", question: "What can happen if issues are not fixed?", answer: `Depending on the case, the authority can impose environmental compensation or take action against the registration, as set out under the ${stream.rules}.` },
      { topic: "Process", question: "Can you prepare the response to the authority?", answer: "Yes. We prepare the response and supporting documents and help you submit them within the time stated in the notice." },
      { topic: "Process", question: "Can a wrong declaration be corrected?", answer: "In many cases it can be corrected through the portal. We review what was declared and recommend the cleanest way to fix it." },
      { topic: "Basics", question: "Will you review my records before the authority does?", answer: "Yes. A pre-audit review of returns, declarations and records often catches gaps early." },
    ],
    surrender: [
      { topic: "Basics", question: `When should I surrender my ${n} EPR registration?`, answer: "When you shut down, stop the regulated activity or restructure in a way that makes the registration unnecessary or inaccurate.", link: book },
      { topic: "Process", question: "What has to be cleared before surrender?", answer: "Pending targets, returns and any compensation need to be cleared first. We list what is outstanding and help you settle it." },
      { topic: "Process", question: "Is amendment different from surrender?", answer: "Yes. Amendment updates details on a registration that continues, while surrender closes it. We help you choose the right one." },
      { topic: "Process", question: "Do you apply on the portal for me?", answer: "Yes. We prepare the application and supporting papers, file it, and follow it up with the authority." },
      { topic: "Documents", question: "What documents will I need?", answer: `You get a checklist for your own case. It usually covers your registration details, returns filed, and proof that obligations are met.${docsLine}` },
      { topic: "Risk", question: "What if I just stop filing instead?", answer: "Leaving a registration open with pending obligations can create problems later. A clean surrender is usually the safer route." },
    ],
  };

  const shared: FaqEntry[] = [
    { topic: "Working with ARKCA", question: `Why use ARKCA for ${n} EPR?`, answer: `We work on ${n} EPR alongside the other EPR streams, so one team handles registration, compliance, credits, legal support and surrender and knows how they connect.` },
    { topic: "Working with ARKCA", question: "What happens after I enquire?", answer: "Send us your details through the enquiry form or book a consultation. We will review your case and tell you what applies to your business." },
    { topic: "Working with ARKCA", question: "Do you work with businesses across India?", answer: "Yes. ARKCA supports businesses across India with EPR and other compliance services." },
  ];

  const live = liveTask(stream.slug, key);
  if (live) {
    const docs: FaqEntry = {
      topic: "Documents",
      question: live.documentsTitle,
      answer: "The following documents are generally required:",
      list: live.documents,
    };
    const rest = specific[key].filter((f) => f.topic !== "Documents");
    return [docs, ...rest, ...shared].slice(0, 9);
  }

  return [...specific[key], ...shared].slice(0, 9);
}

