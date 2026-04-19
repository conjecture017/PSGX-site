import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Package,
  Settings2,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "919914010017";
const CONTACT_EMAIL = "export@psgxglobal.com";

const productCategories = [
  {
    title: "Tiles & Sanitaryware",
    description:
      "Project-ready ceramic, vitrified, porcelain, and bathroom solutions sourced for residential, hospitality, and commercial developments.",
    items: [
      "Floor and wall tiles",
      "Porcelain and vitrified tiles",
      "Wash basins and vanities",
      "Faucets, showers, and accessories",
    ],
  },
  {
    title: "HVAC Systems & Components",
    description:
      "Mechanical systems and accessories for ventilation, cooling, air handling, and allied project requirements.",
    items: [
      "Air handling units",
      "Ducting accessories",
      "Insulation materials",
      "Air distribution products",
    ],
  },
  {
    title: "Building Materials",
    description:
      "Core construction inputs for structural, civil, and infrastructure projects with export-ready packing and documentation support.",
    items: [
      "Steel and structural items",
      "Cement and dry materials",
      "Roofing and cladding",
      "Pipes and plumbing products",
    ],
  },
  {
    title: "Finishes & Site Accessories",
    description:
      "Finishing products that improve durability, appearance, and site readiness across large and small-scale builds.",
    items: [
      "Adhesives and grouts",
      "Paints and coatings",
      "Beading and trims",
      "Safety and site consumables",
    ],
  },
  {
    title: "Hardware & Fittings",
    description:
      "Reliable fittings and architectural hardware selected for long service life, corrosion resistance, and consistent quality.",
    items: [
      "Locks, handles, and hinges",
      "Fasteners and anchors",
      "Brackets and clamps",
      "Brass and stainless accessories",
    ],
  },
  {
    title: "Electrical & Lighting",
    description:
      "Electrical products for building and industrial projects, covering power distribution, controls, and illumination.",
    items: [
      "Cables and wires",
      "Switches and switchgear",
      "LED lighting",
      "Panels and accessories",
    ],
  },
  {
    title: "Mechanical & Industrial Supplies",
    description:
      "Industrial components for utility, MEP, and heavy-duty project requirements across water, energy, and process applications.",
    items: [
      "Valves and pumps",
      "Bellows and flexible joints",
      "Hose assemblies and connectors",
      "Actuators and control components",
    ],
  },
  {
    title: "Scaffolding & Access Systems",
    description:
      "Export-focused scaffolding systems and accessories for contractors, rental fleets, and infrastructure packages.",
    items: [
      "Cuplock and ringlock systems",
      "Adjustable props",
      "Base jacks and accessories",
      "Couplers and fittings",
    ],
  },
];

const advantages = [
  "One sourcing partner across multiple categories",
  "Supplier screening and pre-dispatch quality coordination",
  "Support for inspection, packing, and export documents",
  "Flexible product mix for container consolidation",
  "Fast WhatsApp response for quotations and follow-ups",
  "Clear communication for first-time India buyers",
];

const workflow = [
  {
    step: "01",
    title: "Share Requirement",
    text: "Send product list, target market, quantity, and preferred terms.",
  },
  {
    step: "02",
    title: "Sourcing & Quote",
    text: "We align suitable products, brands, and pricing options for your requirement.",
  },
  {
    step: "03",
    title: "Approval & Inspection",
    text: "Samples, specifications, and inspections can be coordinated before dispatch.",
  },
  {
    step: "04",
    title: "Packing & Shipping",
    text: "We support export packing, paperwork, and shipment planning for smooth dispatch.",
  },
];

const faqs = [
  {
    q: "What products can PSGX GLOBAL supply?",
    a: "We support sourcing across construction, MEP, finishing, hardware, electrical, and industrial categories. The page is structured to match the typical product groups international buyers request together.",
  },
  {
    q: "Do you handle mixed containers?",
    a: "Yes. Mixed category sourcing and consolidation can be planned depending on product compatibility, packing needs, and order volume.",
  },
  {
    q: "Can you support inspection and export documents?",
    a: "Yes. We can coordinate standard export documentation and third-party inspection support when required by the buyer or project.",
  },
  {
    q: "Which markets do you serve?",
    a: "The positioning of this page is global. It is suited for buyers in Africa, the Middle East, Asia, and other import markets looking for India-based sourcing.",
  },
];

function sendTrackingEvent(name, detail) {
  if (typeof window === "undefined") return;

  if (window.fbq) {
    window.fbq("trackCustom", name, detail || {});
  }

  if (window.gtag) {
    window.gtag("event", name, detail || {});
  }
}

function openWhatsApp(product) {
  if (typeof window === "undefined") return;

  const interest = product || "construction material sourcing";
  const text = `Hello PSGX GLOBAL,%0AI want a quotation for ${interest}.%0APlease share pricing, lead time, and export terms.`;

  sendTrackingEvent("whatsapp_click", { product: interest });
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    destination: "",
    product: productCategories[0].title,
    volume: "",
    message: "",
  });

  const emailHref = useMemo(() => {
    const subject = `Quotation Request - ${formState.product || "Construction Materials"}`;
    const body = [
      `Name: ${formState.name || "-"}`,
      `Company: ${formState.company || "-"}`,
      `Email: ${formState.email || "-"}`,
      `Destination: ${formState.destination || "-"}`,
      `Interested Product: ${formState.product || "-"}`,
      `Estimated Volume: ${formState.volume || "-"}`,
      "",
      "Requirement Details:",
      formState.message || "-",
    ].join("\n");

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [formState]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendTrackingEvent("lead_form_submit", { product: formState.product });
    if (typeof window !== "undefined") {
      window.location.href = emailHref;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900 selection:bg-amber-500 selection:text-slate-950">
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-sm font-black tracking-[0.2em] text-white">
              PSGX
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
                PSGX Global
              </p>
              <p className="text-sm text-slate-700">Construction & industrial export sourcing</p>
            </div>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            <a href="#products" className="text-sm font-medium text-slate-600 transition hover:text-amber-600">
              Products
            </a>
            <a href="#why-us" className="text-sm font-medium text-slate-600 transition hover:text-amber-600">
              Why Us
            </a>
            <a href="#process" className="text-sm font-medium text-slate-600 transition hover:text-amber-600">
              Process
            </a>
            <a href="#contact" className="text-sm font-medium text-slate-600 transition hover:text-amber-600">
              Contact
            </a>
            <button
              type="button"
              onClick={() => openWhatsApp()}
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              <MessageSquare className="h-4 w-4" />
              WhatsApp Quote
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex rounded-md p-2 text-slate-700 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              <a href="#products" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-slate-700">
                Products
              </a>
              <a href="#why-us" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-slate-700">
                Why Us
              </a>
              <a href="#process" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-slate-700">
                Process
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-slate-700">
                Contact
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openWhatsApp();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950"
              >
                <MessageSquare className="h-4 w-4" />
                WhatsApp Quote
              </button>
            </div>
          </div>
        )}
      </nav>

      <header
        id="top"
        className="relative overflow-hidden bg-slate-950 px-4 pb-20 pt-16 text-white sm:px-6 lg:px-8"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.22),transparent_30%),linear-gradient(180deg,rgba(15,23,42,0.88),rgba(2,6,23,1))]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
              One partner for multi-category export sourcing from India
            </div>
            <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Export-ready construction, MEP, hardware, and industrial supplies under one roof.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              This rewrite positions PSGX GLOBAL as a broader sourcing partner, not a single-product seller.
              It is structured around the same practical category depth buyers see on strong competitor websites,
              while presenting your brand more clearly and credibly.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => openWhatsApp()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-7 py-4 text-base font-bold text-slate-950 transition hover:bg-amber-400"
              >
                <MessageSquare className="h-5 w-5" />
                Get Pricing Fast
              </button>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-base font-bold text-white transition hover:bg-white hover:text-slate-950"
              >
                <FileText className="h-5 w-5" />
                Request Formal Quote
              </a>
            </div>

            <div className="mt-10 grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-amber-300" />
                <span>Inspection coordination, export documents, and buyer support built into the sales flow.</span>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <Package className="mt-0.5 h-5 w-5 flex-none text-amber-300" />
                <span>Structured for container business, mixed sourcing, and repeat procurement requirements.</span>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="rounded-[1.5rem] bg-white p-6 text-slate-900 shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-600">Core sectors</p>
              <div className="mt-6 space-y-4">
                {[
                  "Construction materials",
                  "HVAC & MEP supply",
                  "Electrical & lighting",
                  "Mechanical & industrial components",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-4"
                  >
                    <span className="font-semibold">{item}</span>
                    <ArrowRight className="h-4 w-4 text-amber-600" />
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
                <p className="text-sm font-semibold text-amber-300">Built for serious buyers</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Importers, distributors, contractors, and procurement teams can use the form or WhatsApp flow
                  to send requirements quickly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="border-y border-slate-200 bg-white px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["7+", "major sourcing categories"],
            ["Global", "buyer-facing export positioning"],
            ["Fast", "WhatsApp-first quotation flow"],
            ["Flexible", "mixed sourcing and project supply"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-stone-50 px-5 py-5 text-center">
              <p className="text-2xl font-black text-slate-950">{value}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">Product categories</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-5xl">
              A more complete product mix aligned with how buyers actually source.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Your existing page looked strong visually but it was too narrow. This version expands the catalog so
              PSGX can compete for broader RFQs instead of only a handful of categories.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {productCategories.map((category) => (
              <article
                key={category.title}
                className="flex h-full flex-col rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <Settings2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-950">{category.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{category.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-700">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-amber-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openWhatsApp(category.title)}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-slate-950 transition hover:text-amber-600"
                >
                  Request this category
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">Why PSGX</p>
              <h2 className="mt-3 text-3xl font-black sm:text-5xl">
                Cleaner positioning, stronger trust signals, and fewer claims you cannot prove.
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
                The previous version relied on hard numbers, testimonials, and operational claims that look like
                placeholders unless backed by evidence. This rewrite keeps the persuasive structure but makes it more
                believable and easier to customize with verified business facts later.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {advantages.map((item) => (
                <div key={item} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <ShieldCheck className="h-6 w-6 text-amber-300" />
                  <p className="mt-4 font-semibold leading-7 text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
              <Globe2 className="h-8 w-8 text-amber-300" />
              <h3 className="mt-4 text-xl font-bold">Export-friendly communication</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                The content now speaks directly to importers and procurement teams, with language focused on RFQs,
                packing, documents, terms, and shipment planning.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
              <Truck className="h-8 w-8 text-amber-300" />
              <h3 className="mt-4 text-xl font-bold">Better category coverage</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Instead of underselling your range, the new structure covers the practical product groupings buyers
                expect from a sourcing partner in this industry.
              </p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6">
              <FileText className="h-8 w-8 text-amber-300" />
              <h3 className="mt-4 text-xl font-bold">More useful lead capture</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                The form now builds a real quotation email instead of pretending to submit successfully with a timeout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">Process</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-5xl">
              A straightforward buyer journey from enquiry to dispatch.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {workflow.map((item) => (
              <div key={item.step} className="rounded-[1.75rem] border border-slate-200 bg-stone-50 p-6">
                <p className="text-sm font-black tracking-[0.25em] text-amber-600">{item.step}</p>
                <h3 className="mt-3 text-xl font-bold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-100 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-white p-8 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-600">Review summary</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950">What needed improvement in the original code</h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-amber-600" />
                <span>The file extension was misleading. It contained React JSX, not HTML.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-amber-600" />
                <span>Mojibake characters and placeholder content reduced professionalism.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-amber-600" />
                <span>Several trust claims sounded unverifiable and should only be used if you can prove them.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-amber-600" />
                <span>The page undersold your range compared with the competitor’s broader category presentation.</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-amber-600" />
                <span>The form only simulated success and did not connect to a real workflow.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">Next step</p>
            <h2 className="mt-3 text-3xl font-black">Replace placeholder facts with your verified company details.</h2>
            <p className="mt-5 text-base leading-8 text-slate-300">
              If you have real warehouse size, company history, certifications, countries served, or project references,
              those can now be dropped into this structure without rewriting the whole page again.
            </p>

            <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
              <p className="text-lg font-bold">Recommended real data to add</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                GST or company identity, city and state, lead times, supported Incoterms, inspection partners,
                payment terms, and product certifications by category.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-amber-300">Contact</p>
            <h2 className="mt-3 text-3xl font-black">Start with WhatsApp or send a detailed quotation request.</h2>
            <div className="mt-8 space-y-4">
              <button
                type="button"
                onClick={() => openWhatsApp()}
                className="flex w-full items-center gap-4 rounded-[1.5rem] bg-white/5 p-4 text-left transition hover:bg-white/10"
              >
                <div className="rounded-2xl bg-green-500/15 p-3 text-green-300">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">WhatsApp</p>
                  <p className="font-bold">+91 99140 10017</p>
                </div>
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-4 rounded-[1.5rem] bg-white/5 p-4 transition hover:bg-white/10"
              >
                <div className="rounded-2xl bg-sky-500/15 p-3 text-sky-300">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="font-bold">{CONTACT_EMAIL}</p>
                </div>
              </a>
              <div className="flex items-center gap-4 rounded-[1.5rem] bg-white/5 p-4">
                <div className="rounded-2xl bg-amber-500/15 p-3 text-amber-300">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Base location</p>
                  <p className="font-bold">Punjab, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-stone-50 p-8">
            <h3 className="text-2xl font-black text-slate-950">Request quotation</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              This form opens a prefilled quotation email so the lead is usable immediately, even before a backend is connected.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Name</span>
                <input
                  required
                  name="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                  placeholder="work@company.com"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Company</span>
                <input
                  name="company"
                  value={formState.company}
                  onChange={handleInputChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                  placeholder="Company name"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Destination market</span>
                <input
                  name="destination"
                  value={formState.destination}
                  onChange={handleInputChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                  placeholder="Country or port"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Product category</span>
                <select
                  name="product"
                  value={formState.product}
                  onChange={handleInputChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                >
                  {productCategories.map((category) => (
                    <option key={category.title}>{category.title}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Estimated volume</span>
                <input
                  name="volume"
                  value={formState.volume}
                  onChange={handleInputChange}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                  placeholder="Example: 1 x 40HQ"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Requirement details</span>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full rounded-[1.5rem] border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500"
                  placeholder="Share sizes, specifications, preferred brands, target price, or shipping terms."
                />
              </label>
              <div className="md:col-span-2 flex flex-col gap-4 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 text-base font-bold text-white transition hover:bg-slate-800"
                >
                  <Mail className="h-5 w-5" />
                  Build Quotation Email
                </button>
                <button
                  type="button"
                  onClick={() => openWhatsApp(formState.product)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-7 py-4 text-base font-bold text-slate-950 transition hover:border-amber-500 hover:text-amber-600"
                >
                  <MessageSquare className="h-5 w-5" />
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-stone-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-amber-600">FAQ</p>
          <h2 className="mt-3 text-center text-3xl font-black text-slate-950 sm:text-5xl">
            Questions buyers usually ask before sending an RFQ
          </h2>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={faq.q} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-bold text-slate-950">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 flex-none text-slate-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 flex-none text-slate-500" />
                    )}
                  </button>
                  {isOpen && <div className="border-t border-slate-100 px-6 py-5 text-sm leading-7 text-slate-600">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-4 py-10 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
        <p className="font-bold uppercase tracking-[0.3em] text-white">PSGX Global</p>
        <p className="mt-2">Construction, MEP, hardware, and industrial sourcing from India.</p>
        <p className="mt-4 text-xs text-slate-500">Replace contact details, claims, and certifications with verified business information before publishing.</p>
      </footer>

      <button
        type="button"
        onClick={() => openWhatsApp()}
        className="fixed bottom-6 right-6 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-105 hover:bg-green-400"
        aria-label="Open WhatsApp"
      >
        <MessageSquare className="h-7 w-7" />
      </button>
    </div>
  );
}
