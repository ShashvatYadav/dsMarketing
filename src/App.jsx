import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Coffee, MessageCircle, Settings, Wrench } from "lucide-react";

const WHATSAPP_NUMBER = "918010503240";

const categoryImages = {
  Machine: ["/images/machine/machine-01.svg", "/images/machine/machine-02.svg"],
  Repair: ["/images/repair/repair-01.svg", "/images/repair/repair-02.svg"],
  Powder: Array.from({ length: 16 }, (_, index) => `/images/powder/product-${String(index + 1).padStart(2, "0")}.jpg`),
  Services: ["/images/services/services-01.svg", "/images/services/services-02.svg"]
};

const serviceCards = [
  {
    title: "Coffee Machine Supply",
    desc: "New commercial coffee machines for offices, startups, and corporate pantries.",
    icon: Coffee
  },
  {
    title: "Machine Repair & AMC",
    desc: "On-site troubleshooting, preventive maintenance, and annual service contracts.",
    icon: Wrench
  },
  {
    title: "Coffee Powder & Consumables",
    desc: "Fresh coffee powder supply, premix, and recurring refill support for teams.",
    icon: Settings
  }
];

const catalog = [
  { title: "Bean-to-Cup Machine", type: "Machine", src: categoryImages.Machine[0] },
  { title: "Office Espresso Setup", type: "Machine", src: categoryImages.Machine[1] },
  { title: "Repair Service Visit", type: "Repair", src: categoryImages.Repair[0] },
  { title: "Urgent Breakdown Repair", type: "Repair", src: categoryImages.Repair[1] },
  ...categoryImages.Powder.map((src, index) => ({
    title: `Coffee Powder Product ${String(index + 1).padStart(2, "0")}`,
    type: "Powder",
    src
  })),
  { title: "Coffee Service Setup", type: "Services", src: categoryImages.Services[0] },
  { title: "Office AMC Support", type: "Services", src: categoryImages.Services[1] }
];

function sendToWhatsApp(intent, details = {}) {
  const payload = {
    brand: "dsmarketing coffee vendor",
    intent,
    page: window.location.pathname,
    section: details.section || "",
    action: details.action || "",
    message: details.message || "",
    formData: details.formData || "",
    timestamp: new Date().toISOString()
  };

  const message = Object.entries(payload)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hello, I need help.\n\n${message}`)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filterTabs = ["All", "Machine", "Repair", "Powder", "Services"];
  const filteredCatalog = useMemo(
    () => (activeFilter === "All" ? catalog : catalog.filter((item) => item.type === activeFilter)),
    [activeFilter]
  );

  useEffect(() => {
    let locked = false;

    const captureIntent = (intent, details) => {
      if (locked) return;
      locked = true;
      sendToWhatsApp(intent, details);
      setTimeout(() => {
        locked = false;
      }, 650);
    };

    const onClick = (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const actionable = target.closest("a, button, [role='button']");
      if (!actionable || actionable.hasAttribute("data-skip-redirect")) return;

      event.preventDefault();
      captureIntent("click-action", {
        section: actionable.closest("section")?.id || "unknown",
        action: actionable.tagName.toLowerCase(),
        message: actionable.textContent?.trim() || "interaction"
      });
    };

    const onSubmit = (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      event.preventDefault();
      const formData = new FormData(form);
      const compact = Array.from(formData.entries())
        .map(([k, v]) => `${k}=${String(v).slice(0, 120)}`)
        .join(", ");
      captureIntent("form-submit", {
        section: form.closest("section")?.id || "enquiry-form",
        action: "submit",
        message: form.getAttribute("aria-label") || "form submit",
        formData: compact
      });
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#home" className="brand" data-skip-redirect>
            <span className="brand-mark">DS</span>
            <span>DS Marketing</span>
          </a>
          <nav className="top-nav" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#products">Products</a>
            <a href="#order">Order</a>
          </nav>
          <button className="btn btn-primary">
            <MessageCircle size={18} />
            WhatsApp Now
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Coffee Machines + Service + Powder</p>
              <h1>Trusted Office Coffee Machine Vendor & Repair Partner</h1>
              <p className="hero-copy">
                We supply corporate coffee machines, provide quick machine repair, and deliver premium coffee powder
                for daily office consumption.
              </p>
              <div className="cta-row">
                <button className="btn btn-primary">
                  Order Coffee Machine <ArrowRight size={18} />
                </button>
                <button className="btn btn-secondary">Request Repair Visit</button>
              </div>
            </div>
            <article className="hero-card">
              <img
                src={categoryImages.Machine[0]}
                alt="Commercial coffee machine for office workspace"
                width="1200"
                height="900"
                loading="eager"
                decoding="async"
              />
            </article>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <h2>Our Coffee Vendor Services</h2>
            <p className="section-lead">
              Complete coffee solution for offices: machine installation, periodic service, and powder refill.
            </p>
            <div className="cards">
              {serviceCards.map((service) => (
                <article className="card" key={service.title}>
                  <service.icon size={20} />
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <button className="text-link">Enquire {service.title}</button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <div className="container">
            <h2>Machines, Repairs, and Coffee Powder Catalog</h2>
            <p className="section-lead">All product images are optimized for fast loading and responsive display.</p>
            <div className="filter-row" role="tablist" aria-label="Catalog category filters">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  data-skip-redirect
                  aria-selected={activeFilter === tab}
                  className={`filter-btn ${activeFilter === tab ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="gallery">
              {filteredCatalog.map((item) => (
                <article className="gallery-item" key={item.src}>
                  <img src={item.src} alt={item.title} width="1200" height="900" loading="lazy" decoding="async" />
                  <div className="gallery-meta">
                    <p>{item.type}</p>
                    <h3>{item.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-contact" id="order">
          <div className="container contact-grid">
            <div>
              <h2>Order or Enquire on WhatsApp</h2>
              <p className="section-lead">
                Select your requirement: new machine order, repair support, coffee powder supply, or service contract.
              </p>
              <div className="contact-list">
                <button className="contact-item">Order New Coffee Machine</button>
                <button className="contact-item">Book Repair Technician</button>
                <button className="contact-item">Coffee Powder Bulk Enquiry</button>
                <button className="contact-item">AMC & Office Setup</button>
              </div>
            </div>
            <form className="lead-form" aria-label="Coffee machine enquiry form">
              <label htmlFor="company">Company Name</label>
              <input id="company" name="company" type="text" required placeholder="Your company" />
              <label htmlFor="person">Contact Person</label>
              <input id="person" name="person" type="text" required placeholder="Your name" />
              <label htmlFor="phone">Phone Number</label>
              <input id="phone" name="phone" type="tel" required placeholder="+91" />
              <label htmlFor="requirement">Requirement</label>
              <textarea
                id="requirement"
                name="requirement"
                rows="4"
                required
                placeholder="Machine order / repair / coffee powder quantity"
              />
              <button className="btn btn-primary" type="submit">
                Submit Enquiry on WhatsApp
              </button>
            </form>
          </div>
        </section>
      </main>
      <button className="floating-wa" aria-label="Instant WhatsApp enquiry">
        <MessageCircle size={18} />
        Quick WhatsApp Enquiry
      </button>
    </div>
  );
}

export default App;
