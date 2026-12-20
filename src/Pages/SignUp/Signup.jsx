import { useState } from "react";
import styles from "./signup.module.css";
import { FcGoogle } from "react-icons/fc";
import { IoLogoGithub } from "react-icons/io";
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
              <FcGoogle size={20} />
              Google
            </button>
            <button type="button" className={styles.socialBtn}>
              <IoLogoGithub size={20} />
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
