import { useEffect } from "react";
import {
  ArrowRight,
  ArrowDownRight,
  Check,
} from "./components/Icons.jsx";
import { SiteNav } from "./components/SiteNav.jsx";
import {
  about,
  tools,
  services,
  projects,
  thinkingStages,
  metrics,
  skillsData,
  processSteps,
} from "./data/portfolioData.js";
import "./App.css";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Work from "./pages/Work.jsx";

function Button({ children, secondary = false, href = "#contact", onClick }) {
  const className = `button ${secondary ? "button-secondary" : ""}`;
  if (href.startsWith("/") && !href.includes("#")) {
    return (
      <Link to={href} onClick={onClick} className={className}>
        {children}
        <ArrowRight size={16} />
      </Link>
    );
  }
  return (
    <a href={href} onClick={onClick} className={className}>
      {children}
      <ArrowRight size={16} />
    </a>
  );
}

function ProjectScreen({ kind, image, title }) {
  if (image) {
    return (
      <div className="project-screen project-screen--image">
        <img src={image} alt={title} className="project-screen-image" />
      </div>
    );
  }

  if (kind === "analytics" || kind === "funnel") {
    return (
      <div className="project-screen analytics-screen">
        <div className="screen-top">
          <span>Overview</span>
          <span className="screen-dot"></span>
        </div>
        <div className="screen-stat">
          <small>{kind === "analytics" ? "STORE EVENTS" : "CONVERSION FUNNEL"}</small>
          <strong>{kind === "analytics" ? "1,703" : "1.20%"}</strong>
        </div>
        <div className="funnel-bars">
          <i style={{ width: "94%" }}></i>
          <i style={{ width: "64%" }}></i>
          <i style={{ width: "42%" }}></i>
          <i style={{ width: "25%" }}></i>
        </div>
        <div className="screen-legend">
          <span>Sessions</span>
          <span>Add to cart</span>
          <span>Checkout</span>
          <span>Purchase</span>
        </div>
      </div>
    );
  }

  if (kind === "cart") {
    return (
      <div className="project-screen cart-screen">
        <div className="screen-top">
          <span>
            YOUR CART <em>03</em>
          </span>
          <span>×</span>
        </div>
        <div className="shipping">
          <span>You're $24 away from free shipping</span>
          <b></b>
          <small>FREE SHIPPING</small>
        </div>
        <div className="cart-product">
          <div className="product-thumb"></div>
          <div>
            <strong>Daily Essential Set</strong>
            <small>Qty 1 · $68.00</small>
          </div>
          <b>$68</b>
        </div>
        <div className="cart-product second">
          <div className="product-thumb"></div>
          <div>
            <strong>Travel Case</strong>
            <small>Qty 1 · $24.00</small>
          </div>
          <b>$24</b>
        </div>
        <button type="button">
          CHECKOUT <ArrowRight size={13} />
        </button>
      </div>
    );
  }

  return (
    <div className={`project-screen ${kind}-screen`}>
      <div className="screen-top">
        <span>{kind === "bundle" ? "BUILD YOUR SET" : "PRODUCT"}</span>
        <span className="screen-menu">•••</span>
      </div>
      <div className="screen-body">
        <div className="screen-image"></div>
        <div className="screen-copy">
          <small>{kind === "bundle" ? "STEP 02 / 03" : "NEW ARRIVAL"}</small>
          <strong>
            {kind === "bundle" ? "Choose your essentials" : "Everyday Form"}
          </strong>
          <p>
            {kind === "bundle"
              ? "Select 3 items and save 15%"
              : "Designed for daily rituals."}
          </p>
          <div className="screen-price">
            ${kind === "bundle" ? "96.00" : "48.00"}
          </div>
          <button type="button">
            {kind === "bundle" ? "ADD TO BUNDLE" : "ADD TO CART"}{" "}
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

function HomePage() {
  useEffect(() => {
    const riseSelectors = [
      "main > section:not(.hero) .section-label",
      "main > section:not(.hero) h2",
      ".intro-copy",
      ".work-heading p",
      ".service-row",
      ".work-feature-body",
      ".work-subcard",
      ".work-archive-bar",
      ".thinking > p",
      ".stages > div",
      ".metric-grid > div",
      ".formula",
      ".dark-heading p",
      ".funnel > div",
      ".about-copy",
      ".skills-grid > div",
      ".process-grid > div",
      ".approach p",
      ".contact-inner > div",
      "main > footer",
    ];
    const clipSelectors = [
      ".work-feature-visual",
      ".work-subcard-visual",
      ".portrait",
    ];

    const riseTargets = Array.from(
      document.querySelectorAll(riseSelectors.join(", "))
    );
    const clipTargets = Array.from(
      document.querySelectorAll(clipSelectors.join(", "))
    );

    if (!riseTargets.length && !clipTargets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    riseTargets.forEach((el) => {
      el.classList.add("reveal");
      const parent = el.parentElement;
      if (parent && el.matches(".service-row, .work-subcard, .stages > div, .metric-grid > div, .funnel > div, .skills-grid > div, .process-grid > div")) {
        const siblings = Array.from(parent.children);
        const idx = siblings.indexOf(el);
        el.style.transitionDelay = `${(idx % 4) * 80}ms`;
      }
      observer.observe(el);
    });

    clipTargets.forEach((el) => {
      el.classList.add("reveal-clip");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const featuredProjects = projects.filter((project) => project.featured);
  const homeProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4);

  return (
    <main>
      {/* Navigation */}
      <SiteNav />

      {/* Hero Section */}
      <section id="top" className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow animate-rise">
            SHOPIFY DEVELOPMENT <span>·</span> CRO <span>·</span> ANALYTICS
          </p>
          <h1 className="animate-rise" style={{ animationDelay: "80ms" }}>
            I BUILD SHOPIFY EXPERIENCES THAT ARE{" "}
            <em>DESIGNED TO CONVERT.</em>
          </h1>
          <p className="hero-lede animate-rise" style={{ animationDelay: "160ms" }}>
            I build, optimize, and measure Shopify storefronts to create better
            customer experiences and improve eCommerce performance.
          </p>
          <div className="hero-actions animate-rise" style={{ animationDelay: "240ms" }}>
            <Button href="/work">View My Work</Button>
            <Button secondary href="#contact">
              Let's Work Together
            </Button>
          </div>
          <p className="capabilities animate-rise" style={{ animationDelay: "320ms" }}>
            Shopify <span>·</span> Liquid <span>·</span> JavaScript <span>·</span>{" "}
            CRO <span>·</span> GA4 <span>·</span> GTM <span>·</span> Meta Pixel
          </p>
        </div>

        <div className="hero-visual animate-rise" style={{ animationDelay: "200ms" }}>
          <div className="hero-grid"></div>
          <div className="hero-browser">
            <div className="browser-bar">
              <span></span>
              <span></span>
              <span></span>
              <small>storefront / collection</small>
            </div>
            <div className="browser-content">
              <div className="browser-sidebar">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
              <div className="browser-main">
                <div className="browser-kicker">FEATURED COLLECTION</div>
                <strong>Designed for everyday.</strong>
                <div className="browser-cards">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>
            </div>
          </div>
          <div className="hero-note note-one">
            01 <span>storefront</span>
          </div>
          <div className="hero-note note-two">
            + <span>measurable</span>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="tools section-shell">
        <p className="eyebrow">TOOLS I WORK WITH</p>
        <div className="tool-list">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        <div style={{ marginTop: "56px", display: "flex", justifyContent: "center" }}>
          <Button href="/work">View All Projects</Button>
        </div>
      </section>

      {/* Intro Section */}
      <section className="intro section-shell">
        <div className="section-label">WHAT I DO</div>
        <h2>I work where Shopify development, user experience, and data meet.</h2>
        <div className="intro-copy">
          <p>
            I don't just build storefronts. I look at how customers move through
            a store, where they drop off, what prevents them from converting, and
            how the experience can be improved.
          </p>
          <p>
            My work combines Shopify development, CRO, analytics, and practical
            implementation to turn eCommerce problems into measurable
            improvements.
          </p>
          <a href="#services" className="text-link">
            Scroll to explore <ArrowDownRight size={18} />
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services section-shell">
        <div className="section-label">SERVICES</div>
        <h2>From storefront development to conversion optimization.</h2>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-main">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="service-items">
                {service.items.map((item) => (
                  <span key={item}>
                    <Check size={14} />
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div style={{ marginTop: "56px", display: "flex", justifyContent: "center" }}>
          <Button href="/work">View All Projects</Button>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="work section-shell">
        <div className="section-label">SELECTED WORK</div>
        <div className="work-heading">
          <h2>
            A selection of Shopify, CRO, and <em>analytics work.</em>
          </h2>
          <p>
            Focused systems and storefront experiences built around the
            problems that matter.
          </p>
        </div>

        {homeProjects.length > 0 && (() => {
          const [leadProject, ...restProjects] = homeProjects;
          const leadLive = leadProject.liveUrl || leadProject.url || leadProject.link;
          const [leadTitleMain, leadTitleSub] = leadProject.title.split(" – ");
          const leadTags = leadProject.tags
            .split("/")
            .map((t) => t.trim())
            .filter(Boolean);

          return (
            <div className="work-showcase">
              {/* Lead Featured Project */}
              <article className="work-feature">
                <div className="work-feature-visual">
                  <div className="work-frame">
                    <ProjectScreen
                      kind={leadProject.kind}
                      image={leadProject.image}
                      title={leadProject.title}
                    />
                  </div>
                </div>
                <div className="work-feature-body">
                  <div className="work-kicker">
                    <span>{leadProject.number}</span>
                    <i></i>
                    <span>{leadProject.category}</span>
                  </div>
                  <h3>
                    {leadTitleMain}
                    {leadTitleSub && <em>{leadTitleSub}</em>}
                  </h3>
                  <p>{leadProject.description}</p>
                  <div className="work-tags">
                    {leadTags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="work-feature-actions">
                    {leadLive ? (
                      <a
                        href={leadLive}
                        target="_blank"
                        rel="noreferrer"
                        className="work-action-link"
                      >
                        <span>View Live Site</span>
                        <i>
                          <ArrowRight size={15} />
                        </i>
                      </a>
                    ) : (
                      <Link to="/work" className="work-action-link">
                        <span>View in Archive</span>
                        <i>
                          <ArrowRight size={15} />
                        </i>
                      </Link>
                    )}
                  </div>
                </div>
              </article>

              {/* Secondary Selected Projects */}
              {restProjects.length > 0 && (
                <div className="work-subgrid">
                  {restProjects.map((project) => {
                    const liveUrl = project.liveUrl || project.url || project.link;
                    const [titleMain, titleSub] = project.title.split(" – ");
                    const tagList = project.tags
                      .split("/")
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .slice(0, 3);

                    return (
                      <article
                        className="work-subcard"
                        key={`${project.number}-${project.title}`}
                      >
                        <div className="work-subcard-visual">
                          <div className="work-frame">
                            <ProjectScreen
                              kind={project.kind}
                              image={project.image}
                              title={project.title}
                            />
                          </div>
                        </div>
                        <div className="work-subcard-body">
                          <div className="work-kicker">
                            <span>{project.category}</span>
                          </div>
                          <h3>
                            {titleMain}
                            {titleSub && <em>{titleSub}</em>}
                          </h3>
                          <p>{project.description}</p>
                        </div>
                        <div className="work-subcard-foot">
                          <div className="work-tags">
                            {tagList.map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                          {liveUrl ? (
                            <a
                              href={liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="work-inline-link"
                            >
                              Live Site <ArrowRight size={14} />
                            </a>
                          ) : (
                            <Link to="/work" className="work-inline-link">
                              Explore <ArrowRight size={14} />
                            </Link>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Archive CTA Bar */}
              <div className="work-archive-bar">
                <div>
                  <small>COMPLETE PORTFOLIO</small>
                  <strong>
                    Explore all {projects.length} Shopify, CRO &amp; Analytics projects.
                  </strong>
                </div>
                <Link to="/work" className="work-archive-btn">
                  <span>View All Work</span>
                  <i>
                    <ArrowRight size={16} />
                  </i>
                </Link>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Thinking Section */}
      <section className="thinking section-shell">
        <div className="section-label">HOW I THINK</div>
        <h2>
          Problem <span>→</span> Data <span>→</span> Solution <span>→</span>{" "}
          Implementation <span>→</span> Result
        </h2>
        <p>
          Good eCommerce optimization starts with understanding the problem. I
          combine user behavior, analytics, and technical implementation to
          identify what matters and turn insights into practical improvements.
        </p>
        <div className="stages">
          {thinkingStages.map((stage) => (
            <div key={stage.step}>
              <span>{stage.step}</span>
              <strong>{stage.name}</strong>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "56px", display: "flex", justifyContent: "center" }}>
          <Button href="/work">View All Projects</Button>
        </div>
      </section>

      {/* Measure Section */}
      <section className="measure section-shell">
        <div className="section-label">MEASURE WHAT MATTERS</div>
        <div className="measure-layout">
          <h2>Better decisions start with the right signals.</h2>
          <div className="metric-grid">
            {metrics.map((metric) => (
              <div key={metric.title}>
                <h3><span>↗</span>{metric.title}</h3>
                <p>{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="formula">
          <span>RPV</span> = Shopify Net Sales <b>÷</b> Total Sessions
        </div>
      </section>

      {/* Dark Data Section */}
      <section className="dark-data">
        <div className="section-shell">
          <div className="section-label">
            ANALYTICS / SAMPLE FUNNEL VISUALIZATION
          </div>
          <div className="dark-heading">
            <h2>
              Data should explain
              <br />
              <em>what design can't.</em>
            </h2>
            <p>
              Reliable measurement makes better experiences possible. I build
              tracking systems that connect storefront behavior to business
              outcomes.
            </p>
          </div>
          <div className="funnel">
            <div>
              <small>SESSIONS</small>
              <strong>142,069</strong>
            </div>
            <i>↓</i>
            <div>
              <small>ADD TO CART</small>
              <strong>9,550</strong>
            </div>
            <i>↓</i>
            <div>
              <small>CHECKOUT</small>
              <strong>4,100</strong>
            </div>
            <i>↓</i>
            <div>
              <small>PURCHASE</small>
              <strong>1,703</strong>
            </div>
          </div>
          <p className="sample-note">
            Sample funnel visualization — not client results.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about section-shell">
        <div className="section-label">ABOUT TUSHAL</div>
        <div className="about-layout">
          <div className="portrait">
            {/* <div className="portrait-mark">TP</div> */}
            <img
              src={about.image}
              alt="Tushal Panara - Shopify Developer"
            />
            <span>
              Shopify
              <br />
              CRO
              <br />
              Analytics
            </span>
          </div>
          <div className="about-copy">
            <h2>Good eCommerce work lives between craft and evidence.</h2>
            <p>
              I'm Tushal Panara, a Shopify Developer focused on building and
              improving eCommerce experiences through development, conversion
              optimization, and performance improvements.
            </p>
            <p>
              My work sits between development, user experience, analytics, and
              conversion optimization. I enjoy solving practical storefront
              problems — whether that's building custom Shopify functionality,
              improving a product journey, fixing tracking, or finding where
              users are dropping from a funnel.
            </p>
            <p>
              I believe the best eCommerce work combines good design, clean
              implementation, and measurable outcomes.
            </p>
            <div className="about-details">
              <div>
                <small>Based in</small>
                <strong>Gujarat, India</strong>
              </div>
              <div>
                <small>Focus</small>
                <strong>Shopify · CRO · Analytics</strong>
              </div>
              {/* <div>
                <small>Working with</small>
                <strong>eCommerce Brands · Agencies · Founders</strong>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills section-shell">
        <div className="section-label">SKILLS &amp; EXPERTISE</div>
        <div className="skills-grid">
          {skillsData.map((category) => (
            <div key={category.category}>
              <h3>{category.category}</h3>
              <div>
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "56px", display: "flex", justifyContent: "center" }}>
          <Button href="/work">View All Projects</Button>
        </div>
      </section>

      {/* Process Section */}
      <section className="process section-shell">
        <div className="section-label">HOW I WORK</div>
        <h2>A practical process, from question to next opportunity.</h2>
        <div className="process-grid">
          {processSteps.map((step) => (
            <div key={step.number}>
              <h3><span>{step.number}</span>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "56px", display: "flex", justifyContent: "center" }}>
          <Button href="/work">View All Projects</Button>
        </div>
      </section>

      {/* Approach Section */}
      <section className="approach">
        <div className="section-shell">
          <h2>
            BUILD LESS.
            <br />
            <em>MEASURE BETTER.</em>
            <br />
            OPTIMIZE WHAT MATTERS.
          </h2>
          <p>
            Every change should have a reason. I focus on solving the actual
            problem instead of adding unnecessary features or redesigning things
            that already work.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section-shell">
        <div className="contact-inner">
          <div>
            <div className="section-label">START A CONVERSATION</div>
            <h2>Have a Shopify problem worth solving?</h2>
            <p>
              Whether you need a Shopify developer, CRO analysis, or reliable
              analytics tracking, let's talk about what you're trying to improve.
            </p>
          </div>
          <div className="contact-actions">
            <Button
              href="mailto:tushalpanara@gmail.com?subject=Project%20Inquiry"
            >
              Email Me
            </Button>
            <small>Shopify Development · CRO · Analytics</small>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer section-shell">
        <div>
          <a href="#top" className="wordmark">
            Tushal Panara
          </a>
          <p>Shopify Developer &amp; CRO</p>
        </div>
        <div className="footer-links">
          <Link to="/work">Work</Link>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-social">
          <a href="tel:+919925239477">
            +91 99252 39477
          </a>

          <a href="mailto:tushalpanara@gmail.com">
            tushalpanara@gmail.com
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Tushal Panara. All rights reserved.</span>
          <span>Built with intention.</span>
        </div>
      </footer>
    </main>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      };
      const frame = requestAnimationFrame(scrollToTarget);
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/work" element={<Work />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </>
  );
}
