import { useState } from "react";
import styles from "./signup.module.css";

/* ---------- Dummy data (replace with API / props later) ---------- */
const DUMMY_USER = {
  fullName: "John Doe",
  email: "john.doe@example.com",
  password: "Project@123",
  confirmPassword: "Project@123",
  agree: true,
};

const DUMMY_HIGHLIGHTS = [
  "Create unlimited projects and tasks",
  "Invite your team in one click",
  "Track progress with live dashboards",
];

const DUMMY_STATS = [
  { value: "12k+", label: "Teams onboarded" },
  { value: "48k", label: "Tasks completed this week" },
];

const DUMMY_TESTIMONIAL = {
  quote:
    "We moved our whole product team to ProjectFlow in an afternoon. Deadlines finally feel under control.",
  name: "Priya Sharma",
  role: "Product Manager, Nimbus Labs",
  initials: "PS",
};

/* ---------- Helpers ---------- */
function getStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
  return { score, label: password ? labels[score] : "" };
}

function EyeIcon({ off }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
      {off && <line x1="3" y1="3" x2="21" y2="21" />}
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* ---------- Component ---------- */
export const Signup = () => {
  const [form, setForm] = useState(DUMMY_USER);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const strength = getStrength(form.password);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (form.password.length < 8) next.password = "Use at least 8 characters.";
    if (form.confirmPassword !== form.password)
      next.confirmPassword = "Passwords do not match.";
    if (!form.agree) next.agree = "Accept the terms to continue.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    // TODO: call your signup API here, e.g.
    // await api.post("/auth/signup", form);
    setSubmitted(true);
  };

  return (
    <div className={styles.signup}>
      {/* ---------- Left: form ---------- */}
      <main className={styles.main}>
        <header>
          <a href="/" className={styles.logo} aria-label="ProjectFlow home">
            <span className={styles.logoMark}>P</span>
            <span className={styles.logoText}>ProjectFlow</span>
          </a>
        </header>

        <div className={styles.card}>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>
            Start organizing your projects in minutes. No credit card needed.
          </p>

          {submitted && (
            <div
              className={`${styles.alert} ${styles.alertSuccess}`}
              role="status"
            >
              <CheckIcon />
              <span>
                Account created for {form.email}. Check your inbox to verify it.
              </span>
            </div>
          )}

          <div className={styles.social}>
            <button type="button" className={styles.socialBtn}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M23 12.27c0-.8-.07-1.56-.2-2.3H12v4.35h6.17a5.28 5.28 0 0 1-2.29 3.47v2.88h3.7C21.8 18.7 23 15.76 23 12.27z"
                />
                <path
                  fill="#34A853"
                  d="M12 23.5c3.1 0 5.7-1.03 7.6-2.8l-3.7-2.88c-1.03.69-2.34 1.1-3.9 1.1-3 0-5.54-2.03-6.45-4.76H1.74v2.98A11.5 11.5 0 0 0 12 23.5z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.55 14.16a6.9 6.9 0 0 1 0-4.32V6.86H1.74a11.5 11.5 0 0 0 0 10.28l3.81-2.98z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.08c1.69 0 3.2.58 4.4 1.72l3.3-3.3C17.7 1.64 15.1.5 12 .5A11.5 11.5 0 0 0 1.74 6.86l3.81 2.98C6.46 7.1 9 5.08 12 5.08z"
                />
              </svg>
              Google
            </button>
            <button type="button" className={styles.socialBtn}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
              </svg>
              GitHub
            </button>
          </div>

          <div className={styles.divider}>
            <span>or sign up with email</span>
          </div>

          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="John Doe"
                value={form.fullName}
                onChange={handleChange}
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && (
                <p className={styles.error}>{errors.fullName}</p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Work email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className={styles.error}>{errors.email}</p>}
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <div className={styles.inputWrap}>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={form.password}
                  onChange={handleChange}
                  aria-invalid={!!errors.password}
                />
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon off={showPassword} />
                </button>
              </div>
              {form.password && (
                <div className={styles.strength} data-level={strength.score}>
                  <div className={styles.strengthBars}>
                    {[1, 2, 3, 4].map((n) => (
                      <span
                        key={n}
                        className={n <= strength.score ? styles.isOn : ""}
                      />
                    ))}
                  </div>
                  <span className={styles.strengthLabel}>{strength.label}</span>
                </div>
              )}
              {errors.password && (
                <p className={styles.error}>{errors.password}</p>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="confirmPassword">Confirm password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={handleChange}
                aria-invalid={!!errors.confirmPassword}
              />
              {errors.confirmPassword && (
                <p className={styles.error}>{errors.confirmPassword}</p>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.check}>
                <input
                  type="checkbox"
                  name="agree"
                  checked={form.agree}
                  onChange={handleChange}
                />
                <span>
                  I agree to the <a href="/terms">Terms of Service</a> and{" "}
                  <a href="/privacy">Privacy Policy</a>.
                </span>
              </label>
              {errors.agree && <p className={styles.error}>{errors.agree}</p>}
            </div>

            <button type="submit" className={styles.submit}>
              Create account
            </button>
          </form>

          <p className={styles.switchText}>
            Already have an account? <a href="/login">Log in</a>
          </p>
        </div>
      </main>

      {/* ---------- Right: showcase panel ---------- */}
      <aside className={styles.aside} aria-label="About ProjectFlow">
        <div className={styles.asideInner}>
          <h2>Your workspace, organized.</h2>
          <ul className={styles.highlights}>
            {DUMMY_HIGHLIGHTS.map((text) => (
              <li key={text}>
                <span className={styles.highlightIcon}>
                  <CheckIcon />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <div className={styles.stats}>
            {DUMMY_STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <figure className={styles.quote}>
            <blockquote>{DUMMY_TESTIMONIAL.quote}</blockquote>
            <figcaption>
              <span className={styles.avatar}>
                {DUMMY_TESTIMONIAL.initials}
              </span>
              <span>
                <strong>{DUMMY_TESTIMONIAL.name}</strong>
                <small>{DUMMY_TESTIMONIAL.role}</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </aside>
    </div>
  );
};
