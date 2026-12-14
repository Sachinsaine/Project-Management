import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Homepage.module.css";

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const features = [
    {
      icon: "📁",
      title: "Project Management",
      description:
        "Create projects, organize your work, set deadlines and keep everything in one place.",
    },
    {
      icon: "✓",
      title: "Task Management",
      description:
        "Break projects into manageable tasks, set priorities and track their progress.",
    },
    {
      icon: "👥",
      title: "Team Collaboration",
      description:
        "Bring your team together, assign responsibilities and work towards shared goals.",
    },
    {
      icon: "📊",
      title: "Progress Tracking",
      description:
        "Monitor project performance and understand how much work has been completed.",
    },
    {
      icon: "📅",
      title: "Deadline Management",
      description:
        "Keep track of important dates and make sure your team stays on schedule.",
    },
    {
      icon: "🔔",
      title: "Notifications",
      description:
        "Stay informed about task assignments, updates and important project activities.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create an account",
      description:
        "Sign up and get access to your personal project management workspace.",
    },
    {
      number: "02",
      title: "Create your project",
      description: "Add project details, set deadlines and organize your work.",
    },
    {
      number: "03",
      title: "Manage your tasks",
      description: "Create tasks, assign team members and set priorities.",
    },
    {
      number: "04",
      title: "Track your progress",
      description:
        "Monitor project activities and keep everything moving forward.",
    },
  ];

  const faqs = [
    {
      question: "What is this project management application?",
      answer:
        "It is a platform designed to help you organize projects, manage tasks, collaborate with team members and track progress from one place.",
    },
    {
      question: "Can I create multiple projects?",
      answer:
        "Yes. You can create and manage multiple projects and organize their tasks separately.",
    },
    {
      question: "Can I assign tasks to team members?",
      answer:
        "Yes. The application is designed to let you assign tasks to team members and track their status.",
    },
    {
      question: "How can I get started?",
      answer:
        "Create an account using the Get Started button. After signing in, you can access your dashboard and start creating projects.",
    },
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={styles.home}>
      <header className={styles.header}>
        <nav className={styles.navbar}>
          <Link to="/" className={styles.logo} onClick={closeMenu}>
            <span className={styles.logoIcon}>P</span>
            <span>ProjectFlow</span>
          </Link>

          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div
            className={`${styles.navLinks} ${
              menuOpen ? styles.navLinksOpen : ""
            }`}
          >
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
            <a href="#features" onClick={closeMenu}>
              Features
            </a>
            <a href="#how-it-works" onClick={closeMenu}>
              How It Works
            </a>
            <a href="#faq" onClick={closeMenu}>
              FAQ
            </a>

            <div className={styles.mobileActions}>
              <Link to="/login" className={styles.loginBtn} onClick={closeMenu}>
                Login
              </Link>
              <Link
                to="/register"
                className={styles.signupBtn}
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </div>
          </div>

          <div className={styles.navActions}>
            <Link to="/login" className={styles.loginBtn}>
              Login
            </Link>
            <Link to="/register" className={styles.signupBtn}>
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="home" className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <span className={styles.badgeDot}></span>
              Your workspace, organized
            </div>

            <h1>
              Manage Projects.
              <span> Achieve More.</span>
            </h1>

            <p className={styles.heroDescription}>
              Plan your projects, organize tasks, collaborate with your team and
              track progress — all from one simple workspace.
            </p>

            <div className={styles.heroActions}>
              <Link to="/register" className={styles.primaryBtn}>
                Get Started Free <span>→</span>
              </Link>

              <a href="#features" className={styles.secondaryBtn}>
                Explore Features
              </a>
            </div>

            <div className={styles.heroNote}>
              <span>✓</span> Organize your work
              <span>✓</span> Stay on track
              <span>✓</span> Work together
            </div>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className={styles.heroVisual}>
            <div className={styles.dashboardPreview}>
              <div className={styles.previewHeader}>
                <div>
                  <div className={styles.previewLogo}>
                    <span>P</span> ProjectFlow
                  </div>
                </div>
                <div className={styles.previewAvatar}>JD</div>
              </div>

              <div className={styles.previewBody}>
                <div className={styles.previewSidebar}>
                  <div className={styles.sidebarActive}>▦ Dashboard</div>
                  <div>▣ Projects</div>
                  <div>☑ My Tasks</div>
                  <div>♙ Team</div>
                  <div>⚙ Settings</div>
                </div>

                <div className={styles.previewMain}>
                  <div className={styles.previewWelcome}>
                    <div>
                      <h3>Welcome back!</h3>
                      <p>Here is your workspace overview.</p>
                    </div>
                    <span>+ New Project</span>
                  </div>

                  <div className={styles.previewStats}>
                    <div className={styles.statCard}>
                      <span>Total Projects</span>
                      <strong>12</strong>
                      <small>Projects created</small>
                    </div>
                    <div className={styles.statCard}>
                      <span>Total Tasks</span>
                      <strong>48</strong>
                      <small>Tasks created</small>
                    </div>
                  </div>

                  <div className={styles.previewProjectTitle}>
                    <strong>Recent Projects</strong>
                    <span>View all →</span>
                  </div>

                  <div className={styles.previewProject}>
                    <div className={styles.projectInfo}>
                      <span className={styles.projectIcon}>W</span>
                      <div>
                        <strong>Website Redesign</strong>
                        <small>12 tasks</small>
                      </div>
                    </div>
                    <span className={styles.statusProgress}>In Progress</span>
                  </div>

                  <div className={styles.previewProject}>
                    <div className={styles.projectInfo}>
                      <span className={styles.projectIcon}>M</span>
                      <div>
                        <strong>Mobile Application</strong>
                        <small>8 tasks</small>
                      </div>
                    </div>
                    <span className={styles.statusDone}>Completed</span>
                  </div>

                  <div className={styles.previewProject}>
                    <div className={styles.projectInfo}>
                      <span className={styles.projectIcon}>D</span>
                      <div>
                        <strong>Dashboard Development</strong>
                        <small>15 tasks</small>
                      </div>
                    </div>
                    <span className={styles.statusPending}>Pending</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.floatingCard}>
              <span>✓</span>
              <div>
                <strong>Task completed!</strong>
                <small>Great work, keep going.</small>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className={styles.featuresSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>OUR FEATURES</span>
            <h2>Everything you need to manage your work</h2>
            <p>
              Simplify your workflow with tools designed to help you plan,
              organize and complete your projects.
            </p>
          </div>

          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div className={styles.featureCard} key={index}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className={styles.workflowSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>HOW IT WORKS</span>
            <h2>Get started in four simple steps</h2>
            <p>
              From planning to completion, manage your projects with a simple
              and organized workflow.
            </p>
          </div>

          <div className={styles.stepsGrid}>
            {steps.map((step, index) => (
              <div className={styles.stepCard} key={index}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {index !== steps.length - 1 && (
                  <span className={styles.stepArrow}>→</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* BENEFITS */}
        <section className={styles.benefitsSection}>
          <div className={styles.benefitsContent}>
            <span className={styles.sectionLabel}>WORK SMARTER</span>
            <h2>Bring your projects and team together.</h2>
            <p>
              Spend less time organizing scattered information and more time
              focusing on meaningful work. Keep project details, tasks and team
              activities organized in one place.
            </p>

            <div className={styles.benefitList}>
              <div>
                <span>✓</span> Keep all project information organized
              </div>
              <div>
                <span>✓</span> Assign tasks and track responsibilities
              </div>
              <div>
                <span>✓</span> Monitor deadlines and task progress
              </div>
              <div>
                <span>✓</span> Stay informed about project activities
              </div>
            </div>

            <Link to="/register" className={styles.primaryBtn}>
              Start Managing Projects →
            </Link>
          </div>

          <div className={styles.benefitsVisual}>
            <div className={styles.progressCard}>
              <div className={styles.progressHeader}>
                <div>
                  <small>PROJECT OVERVIEW</small>
                  <h3>Website Development</h3>
                </div>
                <span>Active</span>
              </div>

              <div className={styles.progressDetails}>
                <span>Overall Progress</span>
                <strong>75%</strong>
              </div>

              <div className={styles.progressTrack}>
                <div className={styles.progressFill}></div>
              </div>

              <div className={styles.progressFooter}>
                <div>
                  <strong>18</strong>
                  <small>Tasks completed</small>
                </div>
                <div>
                  <strong>6</strong>
                  <small>Tasks remaining</small>
                </div>
                <div>
                  <strong>4</strong>
                  <small>Team members</small>
                </div>
              </div>
            </div>

            <div className={styles.taskCard}>
              <span className={styles.taskCheck}>✓</span>
              <div>
                <strong>Design homepage</strong>
                <small>Completed successfully</small>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={styles.faqSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.sectionLabel}>FAQ</span>
            <h2>Frequently asked questions</h2>
            <p>Find answers to common questions about ProjectFlow.</p>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div className={styles.faqItem} key={index}>
                <button
                  className={styles.faqQuestion}
                  onClick={() => toggleFaq(index)}
                  aria-expanded={activeFaq === index}
                >
                  {faq.question}
                  <span>{activeFaq === index ? "−" : "+"}</span>
                </button>

                {activeFaq === index && (
                  <p className={styles.faqAnswer}>{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaContent}>
            <h2>Ready to take control of your projects?</h2>
            <p>
              Create your workspace and start organizing your projects and tasks
              today.
            </p>
            <Link to="/register" className={styles.ctaButton}>
              Get Started Now →
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.logoIcon}>P</span>
              <span>ProjectFlow</span>
            </Link>
            <p>
              A simpler way to organize projects, manage tasks and bring teams
              together.
            </p>
          </div>

          <div className={styles.footerColumn}>
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className={styles.footerColumn}>
            <h4>Account</h4>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </div>

          <div className={styles.footerColumn}>
            <h4>Get Started</h4>
            <p>Organize your work and make progress every day.</p>
            <Link to="/register" className={styles.footerLink}>
              Create an account →
            </Link>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} ProjectFlow. All rights reserved.</p>
          <p>Designed to make project management simpler.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
