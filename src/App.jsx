import { useMemo, useState } from "react";
import { ArrowRight, Coffee, MessageCircle, Settings, Wrench } from "lucide-react";

const WHATSAPP_NUMBER = "918010503240";

const categoryImages = {
  Machine: ["/images/machine/coffee_machine.png", "/images/machine/machine-01.svg", "/images/machine/machine-02.svg"],
  Repair: ["/images/repair/repair-01.svg", "/images/repair/repair-02.svg"],
  Powder: Array.from({ length: 16 }, (_, index) => `/images/powder/product-${String(index + 1).padStart(2, "0")}.jpg`),
  Services: ["/images/services/coffee_service.png", "/images/services/services-01.svg", "/images/services/services-02.svg"]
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
  { title: "Premium Commercial Machine", type: "Machine", src: categoryImages.Machine[0] },
  { title: "Bean-to-Cup Machine", type: "Machine", src: categoryImages.Machine[1] },
  { title: "Office Espresso Setup", type: "Machine", src: categoryImages.Machine[2] },
  { title: "Repair Service Visit", type: "Repair", src: categoryImages.Repair[0] },
  { title: "Urgent Breakdown Repair", type: "Repair", src: categoryImages.Repair[1] },
  ...categoryImages.Powder.map((src, index) => ({
    title: `Coffee Powder Product ${String(index + 1).padStart(2, "0")}`,
    type: "Powder",
    src
  })),
  { title: "Professional Maintenance", type: "Services", src: categoryImages.Services[0] },
  { title: "Coffee Service Setup", type: "Services", src: categoryImages.Services[1] },
  { title: "Office AMC Support", type: "Services", src: categoryImages.Services[2] }
];

function sendToWhatsApp(intent, details = {}) {
  const defaultMessages = {
    "booking-machine":
      "Hello! I am interested in booking a new coffee machine for our office. Could you please share the available models, features, and pricing details?",
    "service-request":
      "Hi there! We are looking for some maintenance and repair support for our coffee machine. How can we schedule a professional technician visit?",
    "powder-order":
      "Hello! We'd like to place an order for your premium coffee powder. Can you share the available pack sizes, rates, and delivery timeline?",
    generic: "Hello! I would like to know more about your coffee machines, powders, and services."
  };
  const messageLines = [defaultMessages[intent] || defaultMessages.generic];

  if (details.message) {
    messageLines.push("", `I am specifically inquiring about: ${details.message}`);
  }
  if (details.formData) {
    messageLines.push("", "Here are my details:", details.formData);
  }

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join("\n"))}`,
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

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const compact = Array.from(formData.entries())
      .map(([key, value]) => `- ${key.charAt(0).toUpperCase() + key.slice(1)}: ${String(value).slice(0, 120)}`)
      .join("\n");
    sendToWhatsApp("service-request", { message: "Website Enquiry Form Submission", formData: compact });
  };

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
          <button className="btn btn-primary" type="button" onClick={() => sendToWhatsApp("generic")}>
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
                <button className="btn btn-primary" type="button" onClick={() => sendToWhatsApp("booking-machine")}>
                  Order Coffee Machine <ArrowRight size={18} />
                </button>
                <button className="btn btn-secondary" type="button" onClick={() => sendToWhatsApp("service-request")}>
                  Request Repair Visit
                </button>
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
                  <button className="text-link" type="button" onClick={() => sendToWhatsApp("service-request", { message: service.title })}>
                    Enquire {service.title}
                  </button>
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
                <article className={`gallery-item ${item.type === "Powder" ? "is-powder" : ""}`} key={item.src}>
                  <img src={item.src} alt={item.title} width="1200" height="900" loading="lazy" decoding="async" />
                  <div className="gallery-meta">
                    <p>{item.type}</p>
                    <h3>{item.title}</h3>
                    <button
                      className="gallery-enquire"
                      type="button"
                      onClick={() =>
                        sendToWhatsApp(item.type === "Powder" ? "powder-order" : item.type === "Machine" ? "booking-machine" : "service-request", {
                          message: item.title
                        })
                      }
                    >
                      Enquire on WhatsApp
                    </button>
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
                <button className="contact-item" type="button" onClick={() => sendToWhatsApp("booking-machine", { message: "Order New Coffee Machine" })}>
                  Order New Coffee Machine
                </button>
                <button className="contact-item" type="button" onClick={() => sendToWhatsApp("service-request", { message: "Book Repair Technician" })}>
                  Book Repair Technician
                </button>
                <button className="contact-item" type="button" onClick={() => sendToWhatsApp("powder-order", { message: "Coffee Powder Bulk Enquiry" })}>
                  Coffee Powder Bulk Enquiry
                </button>
                <button className="contact-item" type="button" onClick={() => sendToWhatsApp("service-request", { message: "AMC & Office Setup" })}>
                  AMC & Office Setup
                </button>
              </div>
            </div>
            <form className="lead-form" aria-label="Coffee machine enquiry form" onSubmit={handleFormSubmit}>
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
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="footer-brand">DS Marketing</p>
            <p className="footer-copy">
              Coffee machine booking, service support, and powder supply for offices across India.
            </p>
            <p className="footer-mail" style={{ marginTop: '1rem', fontWeight: 500, color: 'var(--color-primary, #d49053)' }}>
              <a href="mailto:dsmarketing89@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>dsmarketing89@gmail.com</a>
            </p>
          </div>
          <div>
            <p className="footer-heading">Quick Links</p>
            <div className="footer-links">
              <a href="#services">Services</a>
              <a href="#products">Products</a>
              <a href="#order">Order</a>
            </div>
          </div>
          <div>
            <p className="footer-heading">WhatsApp Help</p>
            <div className="footer-cta">
              <button type="button" onClick={() => sendToWhatsApp("booking-machine")}>
                Book Machine
              </button>
              <button type="button" onClick={() => sendToWhatsApp("service-request")}>
                Service Request
              </button>
              <button type="button" onClick={() => sendToWhatsApp("powder-order")}>
                Order Powder
              </button>
            </div>
          </div>
        </div>
      </footer>
      <button className="floating-wa" aria-label="Instant WhatsApp enquiry" type="button" onClick={() => sendToWhatsApp("generic")}>
        <MessageCircle size={18} />
        Quick WhatsApp Enquiry
      </button>
    </div>
  );
}

export default App;
