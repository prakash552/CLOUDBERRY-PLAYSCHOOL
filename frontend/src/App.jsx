import React, { useEffect, useState } from "react";

const programs = [
  {
    icon: "🧩",
    name: "Toddler",
    age: "1.5 – 3 years",
    detail: "A safe and caring space for little explorers to learn and have fun.",
    color: "butter",
  },
  {
    icon: "✏️",
    name: "Preschool",
    age: "3 – 4 years",
    detail: "Building confidence and curiosity through play and activities.",
    color: "rose",
  },
  {
    icon: "🎒",
    name: "Kindergarten",
    age: "4 – 5 years",
    detail: "Preparing little learners for school with joyful lessons.",
    color: "sky",
  },
  {
    icon: "🎨",
    name: "Pre-K Program",
    age: "5 – 6 years",
    detail: "Growing skills and independence for a bright academic future.",
    color: "mint",
  },
];

const classes = [
  {
    title: "Creative Class",
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=85",
    label: "Art & discovery",
  },
  {
    title: "Indoor Activities",
    image:
      "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=800&q=85",
    label: "Learn through play",
  },
  {
    title: "Music & Movement",
    image:
      "https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=800&q=85",
    label: "Move & make music",
  },
  {
    title: "Outdoor Adventures",
    image:
      "https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=800&q=85",
    label: "Fresh air, nature & play",
  },
  {
    title: "Story Time",
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=85",
    label: "Stories & early literacy",
  },
  {
    title: "Little Scientists",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=85",
    label: "Experiments & discovery",
  },
  {
    title: "Arts & Crafts",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=85",
    label: "Painting, color & creativity",
  },
  {
    title: "Classroom Learning",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=85",
    label: "Learning together every day",
  },
  {
    title: "Building & STEM",
    image:
      "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=85",
    label: "Build, solve & create",
  },
];

const benefits = [
  { icon: "✿", title: "Learning & Fun", color: "purple" },
  { icon: "♧", title: "Healthy Meals", color: "green" },
  { icon: "✿", title: "Creative Play", color: "orange" },
  { icon: "♡", title: "Safe Environment", color: "pink" },
];

const WHATSAPP_NUMBER = "917827504486";

function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

function WhatsAppLink({ className, message, onClick, ariaLabel, children }) {
  return (
    <a
      className={className}
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

function BerryMark() {
  return (
    <span className="berry-mark" aria-hidden="true">
      <span>●</span>
      <span>●</span>
      <span>●</span>
      <i>✦</i>
    </span>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(
    () => sessionStorage.getItem("kidora-loader-seen") !== "true",
  );
  const [loaderExiting, setLoaderExiting] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!loaderVisible) return undefined;

    sessionStorage.setItem("kidora-loader-seen", "true");
    const exitTimer = window.setTimeout(() => setLoaderExiting(true), 1500);
    const removeTimer = window.setTimeout(() => setLoaderVisible(false), 2000);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [loaderVisible]);

  const handleNewsletter = (event) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    const subject = encodeURIComponent("Kidora Playschool newsletter");
    const body = encodeURIComponent(`Please add me to the newsletter: ${email}`);
    window.location.href = `mailto:kidoraplayschool@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      {loaderVisible && (
        <div
          className={loaderExiting ? "preloader preloader-exiting" : "preloader"}
          role="status"
          aria-live="polite"
          aria-label="Loading Kidora Playschool"
        >
          <div className="preloader-card">
            <span className="loader-sparkle loader-sparkle-one" aria-hidden="true">✦</span>
            <span className="loader-sparkle loader-sparkle-two" aria-hidden="true">✧</span>
            <div className="loader-brand">
              <BerryMark />
              <span className="brand-name">Kidora<span>playschool</span></span>
            </div>
            <div className="loader-garden" aria-hidden="true">
              <span className="loader-cloud">☁</span>
              <span className="loader-flower">🌼</span>
              <span className="loader-butterfly">✿</span>
            </div>
            <p className="loader-message">Little things are growing...</p>
            <div className="loader-progress" aria-hidden="true"><span /></div>
            <p className="loader-caption">A happy little world is just a moment away</p>
            <div className="loader-dots" aria-hidden="true"><i /><i /><i /></div>
          </div>
        </div>
      )}
      <div className="topbar">
        <div className="topbar-inner">
          <p><span>✦</span> Welcome to Kidora — nurturing little minds, growing big futures</p>
          <div className="topbar-details">
            <a href="mailto:kidoraplayschool@gmail.com">✉ kidoraplayschool@gmail.com</a>
            <a href="tel:+917827504486">☎ +91 78275 04486</a>
            <span>◷ Mon – Fri: 8:00 AM – 6:00 PM</span>
          </div>
        </div>
      </div>

      <header className="header">
        <a className="brand" href="#home" aria-label="Kidora Playschool home" onClick={closeMenu}>
          <BerryMark />
          <span className="brand-name">Kidora<span>playschool</span></span>
        </a>
        <nav id="main-navigation" className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#classes" onClick={closeMenu}>Our Classes</a>
          <a href="#families" onClick={closeMenu}>Families</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <WhatsAppLink
            className="nav-connect"
            message="Hi Kidora Playschool, I would like to know more about admissions."
            onClick={closeMenu}
          >
            Let&apos;s Connect <ArrowIcon />
          </WhatsAppLink>
        </nav>
        <WhatsAppLink
          className="button button-orange header-cta"
          message="Hi Kidora Playschool, I would like to know about enrollment."
        >
          Enroll Now <ArrowIcon />
        </WhatsAppLink>
        <button
          className={menuOpen ? "menu-toggle is-open" : "menu-toggle"}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-inner section-wrap">
            <div className="hero-copy">
              <div className="trust-pill"><span>★</span> Trusted by 200+ happy families</div>
              <h1>
                A Happy Place<br />
                <span className="purple-word">to Grow,</span>{" "}
                <span className="orange-word">Play</span><br />
                And <span className="green-word">Learn</span>
              </h1>
              <p>
                A safe, inspiring place where little ones learn, explore, create and grow — one happy
                day at a time.
              </p>
              <div className="hero-actions">
                <WhatsAppLink
                  className="button button-orange"
                  message="Hi Kidora Playschool, I would like to know about admissions."
                >
                  Admissions Open <ArrowIcon />
                </WhatsAppLink>
                <a className="video-link" href="#classes"><span className="video-play">▶</span> Play Video</a>
              </div>
              <div className="hero-footnote"><span>♡</span> Play, discover, and bloom at Kidora</div>
            </div>

            <div className="hero-visual">
              <span className="hero-cloud cloud-one" aria-hidden="true">☁</span>
              <span className="hero-cloud cloud-two" aria-hidden="true">☁</span>
              <span className="hero-doodle doodle-crown" aria-hidden="true">♛</span>
              <span className="hero-doodle doodle-star-one" aria-hidden="true">✦</span>
              <span className="hero-doodle doodle-star-two" aria-hidden="true">✧</span>
              <div className="hero-photo">
                <img
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1100&q=85"
                  alt="A young child enjoying a sunny day of play and discovery"
                  fetchpriority="high"
                />
              </div>
              <div className="admission-sticker">
                <span>2026–2027</span>
                <strong>ADMISSION</strong>
                <b>OPEN</b>
              </div>
              <div className="hero-scribble" aria-hidden="true">〰</div>
            </div>
          </div>
          <div className="hero-wave" aria-hidden="true" />
        </section>

        <section className="about section-wrap" id="about">
          <div className="about-visual">
            <div className="about-blob" />
            <img
              src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=900&q=85"
              alt="Young children learning, playing and making friends"
              loading="lazy"
            />
            <div className="activity-badge"><strong>38+</strong><span>fun little<br />activities</span></div>
            <span className="about-sparkle" aria-hidden="true">✧</span>
          </div>
          <div className="about-copy">
            <span className="section-tag">About Us</span>
            <h2>Safe, Fun &amp; Educational —<br />Just What Your Child Needs</h2>
            <p>
              We focus on your child&apos;s overall growth and development through creative learning,
              caring relationships and play-based activities.
            </p>
            <div className="benefit-grid">
              {benefits.map((benefit) => (
                <div className="benefit" key={benefit.title}>
                  <span className={`benefit-icon ${benefit.color}`}>{benefit.icon}</span>
                  <span>{benefit.title}</span>
                </div>
              ))}
            </div>
            <WhatsAppLink
              className="button button-orange"
              message="Hi Kidora Playschool, I would like more information about the school."
            >
              Learn More <ArrowIcon />
            </WhatsAppLink>
          </div>
        </section>

        <section className="programs section-wrap" id="programs">
          <div className="center-heading">
            <span className="heading-sparkle" aria-hidden="true">✧</span>
            <div className="section-tag">Our Programs</div>
            <span className="heading-sparkle" aria-hidden="true">✧</span>
            <h2>Little Learners, <span>Bright Beginnings</span></h2>
            <p>Every age has its own magic. Find the perfect first adventure for your child.</p>
          </div>
          <div className="program-grid">
            {programs.map((program) => (
              <article className={`program-card ${program.color}`} key={program.name}>
                <div className="program-icon">{program.icon}</div>
                <h3>{program.name}</h3>
                <div className="program-age">{program.age}</div>
                <p>{program.detail}</p>
                <a href={getWhatsAppUrl(`Hi Kidora Playschool, I would like to know more about ${program.name} for ages ${program.age}.`)} target="_blank" rel="noopener noreferrer">
                  Learn More <ArrowIcon />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="classes" id="classes">
          <span className="classes-doodle classes-doodle-one" aria-hidden="true">✧</span>
          <span className="classes-doodle classes-doodle-two" aria-hidden="true">♛</span>
          <div className="classes-inner section-wrap">
            <div className="center-heading light-heading">
              <span className="section-tag">Our Classes</span>
              <h2>Nurturing Young Minds — with<br />Love &amp; <span>Learning</span></h2>
              <p>Busy hands, curious minds, and a little magic in every classroom.</p>
            </div>
            <div className="class-grid">
              {classes.map((item, index) => (
                <article className="class-card" key={item.title}>
                  <div className={`class-image class-image-${index + 1}`}>
                    <img src={item.image} alt={item.label} loading="lazy" />
                    <span>{item.title}</span>
                  </div>
                  <div className="class-card-copy">
                    <h3>{item.title}</h3>
                    <p>{item.label}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="stats-bar">
            <div className="stat"><span className="stat-icon yellow">☺</span><p><strong>200+</strong><span>Happy Families</span></p></div>
            <div className="stat"><span className="stat-icon violet">♧</span><p><strong>25+</strong><span>Caring Teachers</span></p></div>
            <div className="stat"><span className="stat-icon pink">✿</span><p><strong>10+</strong><span>Years of Wonder</span></p></div>
            <div className="stat"><span className="stat-icon green">★</span><p><strong>38+</strong><span>Ways to Explore</span></p></div>
          </div>
        </section>

        <section className="family-section section-wrap" id="families">
          <article className="testimonial-card">
            <div className="testimonial-copy">
              <span className="quote-mark">“</span>
              <p>Kidora has been such a wonderful experience for our child. The teachers are caring and the activities are amazing!</p>
              <div className="review-stars" aria-label="Five stars">★★★★★</div>
              <strong>— Amit Jain</strong>
              <span className="review-caption">Happy Parent</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1503919005314-30d93d07d823?auto=format&fit=crop&w=650&q=85"
              alt="A happy young learner enjoying time at playschool"
              loading="lazy"
            />
          </article>

          <article className="tour-card" id="contact">
            <div className="tour-copy">
              <h2>Take a School Tour</h2>
              <p>See how we create a safe and exciting learning experience.</p>
              <ul>
                <li>Modern Classrooms</li>
                <li>Play Areas</li>
                <li>Expert Teachers</li>
              </ul>
              <WhatsAppLink
                className="button button-orange"
                message="Hi Kidora Playschool, I would like to book a school tour."
              >
                Book a Tour <ArrowIcon />
              </WhatsAppLink>
            </div>
            <img
              src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=700&q=85"
              alt="A welcoming school building with bright classrooms"
              loading="lazy"
            />
          </article>
        </section>

        <section className="newsletter section-wrap">
          <div className="newsletter-art" aria-hidden="true">✉</div>
          <div className="newsletter-copy">
            <h2>Stay Updated!</h2>
            <p>Subscribe for little updates, school news and happy happenings.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleNewsletter}>
            <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
            <input id="newsletter-email" name="email" type="email" placeholder="Enter your email address" required />
            <button type="submit">Subscribe <ArrowIcon /></button>
          </form>
          <span className="newsletter-doodle" aria-hidden="true">✧</span>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main section-wrap">
          <div className="footer-about">
            <a className="brand footer-brand" href="#home">
              <BerryMark />
              <span className="brand-name">Kidora<span>playschool</span></span>
            </a>
            <p>We provide a safe, caring and stimulating environment where children learn, grow and shine.</p>
            <div className="social-links" aria-label="Social media">
              <a href="https://www.facebook.com/" aria-label="Facebook">f</a>
              <a href="https://www.instagram.com/" aria-label="Instagram">◎</a>
              <a href="https://www.youtube.com/" aria-label="YouTube">▶</a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="#about">About Us</a>
            <a href="#programs">Admissions</a>
            <a href="#classes">Our Classes</a>
            <a href="#families">Contact Us</a>
          </div>
          <div className="footer-column">
            <h3>Programs</h3>
            <a href="#programs">Toddler</a>
            <a href="#programs">Preschool</a>
            <a href="#programs">Kindergarten</a>
            <a href="#programs">Pre-K Program</a>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <a href="#contact">✧ Kidora Playschool</a>
            <a href="tel:+917827504486">☎ +91 78275 04486</a>
            <a href="mailto:kidoraplayschool@gmail.com">✉ kidoraplayschool@gmail.com</a>
            <span>◷ Mon – Fri: 8 AM – 6 PM</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Kidora Playschool. Little things, big love.</span>
          <span>Made with love for little learners <b>♡</b></span>
        </div>
      </footer>
      <WhatsAppLink
        className="whatsapp-float"
        message="Hello Kidora Playschool, I would like to know more."
        ariaLabel="Chat with Kidora Playschool on WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.3-1.6A12.6 12.6 0 1 0 16 3.2Zm0 22.8a10.1 10.1 0 0 1-5.2-1.4l-.4-.2-3.7 1 1-3.6-.3-.4A10.2 10.2 0 1 1 16 26Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.4 1 2.7 1.2 2.9c.1.2 2 3.1 4.8 4.3.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.6-.4Z" />
        </svg>
        <span>WhatsApp</span>
      </WhatsAppLink>
    </div>
  );
}

export default App;
