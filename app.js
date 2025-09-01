const { useState, useEffect } = React;

// Navigation Component
const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const scrollToSection = (sectionId, event) => {
    if (event) {
      event.preventDefault();
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = document.querySelector(".navbar").offsetHeight;
      const elementPosition = element.offsetTop - navHeight - 20;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">Siddhi Daatri HR</div>
        <ul className="nav-links">
          <li>
            <a href="#home" onClick={(e) => scrollToSection("home", e)}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={(e) => scrollToSection("about", e)}>
              About
            </a>
          </li>
          <li>
            <a href="#services" onClick={(e) => scrollToSection("services", e)}>
              Services
            </a>
          </li>
          <li>
            <a
              href="#industries"
              onClick={(e) => scrollToSection("industries", e)}
            >
              Industries
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => scrollToSection("contact", e)}>
              Contact
            </a>
          </li>
        </ul>
        <div className="nav-contact">
          <i className="fas fa-phone"></i> +91-8895208983
        </div>
        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          <i className="fas fa-bars"></i>
        </button>
        <div className={`mobile-menu ${mobileMenuOpen ? "active" : ""}`}>
          <ul className="mobile-nav-links">
            <li>
              <a href="#home" onClick={(e) => scrollToSection("home", e)}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => scrollToSection("about", e)}>
                About
              </a>
            </li>
            <li>
              <a
                href="#services"
                onClick={(e) => scrollToSection("services", e)}
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#industries"
                onClick={(e) => scrollToSection("industries", e)}
              >
                Industries
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => scrollToSection("contact", e)}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

// Hero Section Component
const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      const navHeight = document.querySelector(".navbar").offsetHeight;
      const elementPosition = element.offsetTop - navHeight - 20;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  function changeBackground() {
    console.log("Changing background", currentIndex);
    const images = [
      // "/images/slider1.jpg",
      // "/images/slider2.jpg",
      "/images/slider3.jpg",
      "/images/slider4.jpg",
    ];
    const hero = document.querySelector(".hero");
    // Update the CSS custom property with the next image URL
    hero.style.setProperty("--bg-image", `url("${images[currentIndex]}")`);

    // Increment the index and loop back to the start if necessary
    setCurrentIndex((prevValue) => {
      return (prevValue + 1) % images.length;
    });
  }

  useEffect(() => {
    setTimeout(() => {
      changeBackground();
    }, 1000);
  }, [currentIndex]);

  return (
    <section id="home" className="hero">
      <div className="hero-content container">
        <div className="fade-in-up">
          <h1
            className="section-title"
            style={{
              fontSize: "var(--font-size-4xl)",
              marginBottom: "var(--space-16)",
            }}
          >
            Bridging the Gap Between Employers and Job Seekers
          </h1>
          <p
            className="section-subtitle"
            style={{
              fontSize: "var(--font-size-xl)",
              marginBottom: "var(--space-32)",
            }}
          >
            Transforming careers and businesses since 2015 with expert HR
            solutions, recruitment services, and career guidance in Brahmapur,
            Odisha.
          </p>
          <div className="cta-buttons">
            <button
              className="btn-cta btn-primary-cta"
              onClick={scrollToServices}
            >
              <i
                className="fas fa-building"
                style={{ marginRight: "var(--space-8)" }}
              ></i>
              For Employers
            </button>
            <button
              className="btn-cta btn-secondary-cta"
              onClick={scrollToServices}
            >
              <i
                className="fas fa-user-tie"
                style={{ marginRight: "var(--space-8)" }}
              ></i>
              For Job Seekers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Statistics Component
const Statistics = () => {
  const stats = [
    { number: "500+", label: "Companies Served" },
    { number: "10,000+", label: "Successful Placements" },
    { number: "15+", label: "Industry Sectors" },
    { number: "95%", label: "Client Satisfaction" },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <div key={index} className="stat-card fade-in-up">
          <div className="stat-number">{stat.number}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

// About Section Component
const AboutSection = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header fade-in-up">
          <h2 className="section-title">About Siddhi Daatri HR Consultancy</h2>
          <p className="section-subtitle">
            Established in 2015, we have carved a niche for ourselves in the
            recruitment and HR solutions landscape, serving clients across
            Brahmapur, Orissa with dedication and expertise.
          </p>
        </div>

        <Statistics />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "var(--space-32)",
            marginTop: "var(--space-32)",
          }}
        >
          <div className="card fade-in-up">
            <div className="card__body">
              <h3
                style={{
                  marginBottom: "var(--space-16)",
                  color: "var(--color-primary)",
                }}
              >
                Our Mission
              </h3>
              <p>
                To bridge the gap between employers and job seekers by providing
                comprehensive HR solutions that drive organizational success and
                career growth.
              </p>
            </div>
          </div>

          <div className="card fade-in-up">
            <div className="card__body">
              <h3
                style={{
                  marginBottom: "var(--space-16)",
                  color: "var(--color-primary)",
                }}
              >
                Our Leadership
              </h3>
              <p>
                <strong>Mr. Rajesh Kumar</strong> - Founder & CEO
              </p>
              <p>
                15+ years of experience in HR and talent acquisition, leading
                our team of 25+ HR professionals with expertise and vision.
              </p>
            </div>
          </div>

          <div className="card fade-in-up">
            <div className="card__body">
              <h3
                style={{
                  marginBottom: "var(--space-16)",
                  color: "var(--color-primary)",
                }}
              >
                Why Choose Us
              </h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "var(--space-8)" }}>
                  <i
                    className="fas fa-check"
                    style={{
                      color: "var(--color-success)",
                      marginRight: "var(--space-8)",
                    }}
                  ></i>
                  No fees for job seekers
                </li>
                <li style={{ marginBottom: "var(--space-8)" }}>
                  <i
                    className="fas fa-check"
                    style={{
                      color: "var(--color-success)",
                      marginRight: "var(--space-8)",
                    }}
                  ></i>
                  Thorough screening process
                </li>
                <li style={{ marginBottom: "var(--space-8)" }}>
                  <i
                    className="fas fa-check"
                    style={{
                      color: "var(--color-success)",
                      marginRight: "var(--space-8)",
                    }}
                  ></i>
                  Industry expertise
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section Component
const ServicesSection = () => {
  const employerServices = [
    {
      title: "Manpower Recruitment",
      description:
        "Skilled and semi-skilled manpower across industries with proper screening process",
      icon: "fas fa-users",
    },
    {
      title: "HR Solutions",
      description:
        "Policy development, payroll processing, and statutory compliance",
      icon: "fas fa-cogs",
    },
    {
      title: "Permanent Staffing",
      description: "Long-term role placements within organizations",
      icon: "fas fa-briefcase",
    },
    {
      title: "Training & Development",
      description: "Corporate training sessions to enhance employee skills",
      icon: "fas fa-graduation-cap",
    },
  ];

  const jobSeekerServices = [
    {
      title: "Placement Assistance",
      description:
        "Connect with opportunities across all industries - No fees charged",
      icon: "fas fa-bullseye",
    },
    {
      title: "Career Counseling",
      description: "Guidance and support for career planning and development",
      icon: "fas fa-compass",
    },
    {
      title: "Resume Building",
      description: "Professional and effective resume creation services",
      icon: "fas fa-file-alt",
    },
    {
      title: "Interview Preparation",
      description: "Coaching and guidance to excel in job interviews",
      icon: "fas fa-comments",
    },
  ];

  return (
    <section
      id="services"
      className="section"
      style={{ background: "var(--color-bg-1)" }}
    >
      <div className="container">
        <div className="section-header fade-in-up">
          <h2 className="section-title">Our Comprehensive Services</h2>
          <p className="section-subtitle">
            Tailored solutions for both employers seeking talent and
            professionals seeking opportunities
          </p>
        </div>

        {/* For Employers */}
        <div style={{ marginBottom: "var(--space-32)" }}>
          <h3
            style={{
              fontSize: "var(--font-size-2xl)",
              textAlign: "center",
              marginBottom: "var(--space-24)",
              color: "var(--color-primary)",
            }}
          >
            <i
              className="fas fa-building"
              style={{ marginRight: "var(--space-8)" }}
            ></i>
            For Employers
          </h3>
          <div className="services-grid">
            {employerServices.map((service, index) => (
              <div key={index} className="service-card fade-in-up">
                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>
                <h4 className="service-title">{service.title}</h4>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* For Job Seekers */}
        <div>
          <h3
            style={{
              fontSize: "var(--font-size-2xl)",
              textAlign: "center",
              marginBottom: "var(--space-24)",
              color: "var(--color-primary)",
            }}
          >
            <i
              className="fas fa-user-tie"
              style={{ marginRight: "var(--space-8)" }}
            ></i>
            For Job Seekers
          </h3>
          <div className="services-grid">
            {jobSeekerServices.map((service, index) => (
              <div key={index} className="service-card fade-in-up">
                <div className="service-icon">
                  <i className={service.icon}></i>
                </div>
                <h4 className="service-title">{service.title}</h4>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Industries Section Component
const IndustriesSection = () => {
  const industries = [
    "Information Technology",
    "Manufacturing",
    "Healthcare & Pharmaceuticals",
    "Retail & E-commerce",
    "FMCG",
    "Banking & Financial Services",
    "Telecommunications",
    "Education",
    "Construction",
    "Logistics & Supply Chain",
  ];

  return (
    <section id="industries" className="section">
      <div className="container">
        <div className="section-header fade-in-up">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="section-subtitle">
            Comprehensive recruitment solutions across diverse industry sectors
          </p>
        </div>
        <div className="industries-grid">
          {industries.map((industry, index) => (
            <div key={index} className="industry-item fade-in-up">
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section Component
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      position: "HR Manager, TechCorp Ltd",
      text: "Siddhi Daatri helped us find the perfect candidates for our critical positions. Their screening process is thorough and professional.",
      rating: 5,
    },
    {
      name: "Amit Patel",
      position: "Software Developer",
      text: "Got my dream job through Siddhi Daatri. The team guided me throughout the process and prepared me well for interviews.",
      rating: 5,
    },
    {
      name: "Sunita Das",
      position: "Operations Manager, ManufacturePro",
      text: "Excellent service for permanent staffing needs. They understand our requirements and deliver quality candidates consistently.",
      rating: 5,
    },
  ];

  return (
    <section className="section" style={{ background: "var(--color-bg-3)" }}>
      <div className="container">
        <div className="section-header fade-in-up">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Trusted by employers and job seekers across Brahmapur and beyond
          </p>
        </div>
        <div className="testimonials-slider">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card fade-in-up">
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star"></i>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">{testimonial.name}</div>
              <div className="testimonial-position">{testimonial.position}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section Component
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    serviceType: "employer",
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show success message
    setShowSuccess(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      serviceType: "employer",
    });

    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header fade-in-up">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to transform your business or career? Contact us today for
            expert HR solutions.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "var(--space-32)",
          }}
        >
          <div className="fade-in-up">
            {showSuccess && (
              <div
                className="status status--success"
                style={{ marginBottom: "var(--space-16)" }}
              >
                <i
                  className="fas fa-check-circle"
                  style={{ marginRight: "var(--space-8)" }}
                ></i>
                Thank you for your message! We will get back to you within 24
                hours.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <input
                    type="text"
                    name="company"
                    className="form-control"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">I am looking for *</label>
                <select
                  name="serviceType"
                  className="form-control"
                  value={formData.serviceType}
                  onChange={handleChange}
                  required
                >
                  <option value="employer">
                    Recruitment Services (Employer)
                  </option>
                  <option value="jobseeker">
                    Job Opportunities (Job Seeker)
                  </option>
                  <option value="hr-solutions">HR Consulting Solutions</option>
                  <option value="training">Training & Development</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  name="message"
                  className="form-control"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn--primary btn--full-width"
              >
                <i
                  className="fas fa-paper-plane"
                  style={{ marginRight: "var(--space-8)" }}
                ></i>
                Send Message
              </button>
            </form>
          </div>

          <div className="fade-in-up">
            <div className="contact-info">
              <h3
                style={{
                  marginBottom: "var(--space-20)",
                  color: "var(--color-primary)",
                }}
              >
                Contact Information
              </h3>

              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Address:</strong>
                  <br />
                  Shakti Nagar 2nd lane, Haladia Padar,
                  <br />
                  Brahmapur, Ganjam, Odisha, 760003
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <div>
                  <strong>Phone:</strong>
                  <br />
                  +91-8895208983
                  <br />
                  7900192111
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <strong>Email:</strong>
                  <br />
                  sdhrc5@zohomail.in
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-clock"></i>
                <div>
                  <strong>Business Hours:</strong>
                  <br />
                  Monday to Saturday: 9:30 AM - 6:30 PM
                  <br />
                  Sunday: 9:30 AM - 4:30 PM
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const scrollToSection = (sectionId, event) => {
    if (event) {
      event.preventDefault();
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = document.querySelector(".navbar").offsetHeight;
      const elementPosition = element.offsetTop - navHeight - 20;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Siddhi Daatri HR Consultancy</h4>
            <p>
              Bridging the gap between employers and job seekers since 2015.
              Your trusted partner for comprehensive HR solutions in Brahmapur,
              Odisha.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#home" onClick={(e) => scrollToSection("home", e)}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => scrollToSection("about", e)}>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection("services", e)}
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#industries"
                  onClick={(e) => scrollToSection("industries", e)}
                >
                  Industries
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection("contact", e)}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection("services", e)}
                >
                  Manpower Recruitment
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection("services", e)}
                >
                  HR Solutions
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection("services", e)}
                >
                  Permanent Staffing
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection("services", e)}
                >
                  Career Counseling
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => scrollToSection("services", e)}
                >
                  Training & Development
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div
              className="contact-item"
              style={{ marginBottom: "var(--space-8)" }}
            >
              <i className="fas fa-phone"></i>
              <span>+91-8895208983</span>
            </div>
            <div
              className="contact-item"
              style={{ marginBottom: "var(--space-8)" }}
            >
              <i className="fas fa-envelope"></i>
              <span>sdhrc5@zohomail.in</span>
            </div>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Brahmapur, Odisha</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; 2025 Siddhi Daatri HR Consultancy. All rights reserved. |
            Established 2015
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  useEffect(() => {
    // Add scroll effect to navbar
    const navbar = document.querySelector(".navbar");
    const handleScroll = () => {
      if (window.scrollY > 100) {
        navbar.style.background = "rgba(19, 52, 59, 0.98)";
        navbar.style.boxShadow = "var(--shadow-md)";
      } else {
        navbar.style.background = "rgba(19, 52, 59, 0.95)";
        navbar.style.boxShadow = "none";
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <IndustriesSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

// Render the App
ReactDOM.render(<App />, document.getElementById("root"));
