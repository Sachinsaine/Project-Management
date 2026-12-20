import styles from "./signin.module.css";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { IoLogoGithub } from "react-icons/io";

const DUMMY_SUMMARY = {
  greeting: "Welcome back, John",
  text: "Here is what your team got done since your last visit.",
  stats: [
    { value: "12", label: "Active projects" },
    { value: "48", label: "Tasks created" },
    { value: "36", label: "Tasks completed" },
  ],
  projects: [
    {
      initial: "W",
      name: "Website Redesign",
      tasks: "12 tasks",
      status: "In Progress",
      tone: "info",
    },
    {
      initial: "M",
      name: "Mobile Application",
      tasks: "8 tasks",
      status: "Completed",
      tone: "success",
    },
    {
      initial: "D",
      name: "Dashboard Development",
      tasks: "15 tasks",
      status: "Pending",
      tone: "warning",
    },
  ],
};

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

export const SignIn = () => {
  return (
    <div className={styles.signin}>
      <main className={styles.main}>
        <div className={styles.card}>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>
            Log in to pick up where you left off.
          </p>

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
            <span>or log in with email</span>
          </div>

          <form className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
              />
            </div>

            <div className={styles.field}>
              <div className={styles.labelRow}>
                <label htmlFor="password">Password</label>
                <a href="/forgot-password" className={styles.forgot}>
                  Forgot password?
                </a>
              </div>
              <div className={styles.inputWrap}>
                <input
                  id="password"
                  name="password"
                  type="text"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                />
                <button type="button" className={styles.toggle}>
                  <EyeIcon />
                </button>
              </div>
            </div>

            <label className={styles.check}>
              <input type="checkbox" name="remember" />
              <span>Keep me logged in on this device</span>
            </label>

            <button type="submit" className={styles.submit}>
              Log in
            </button>
          </form>

          <p className={styles.switchText}>
            New to ProjectFlow? <Link to="/sign-up">Create an account</Link>
          </p>
        </div>
      </main>

      <aside className={styles.aside} aria-label="Workspace preview">
        <div className={styles.asideInner}>
          <h2>{DUMMY_SUMMARY.greeting}</h2>
          <p className={styles.asideText}>{DUMMY_SUMMARY.text}</p>

          <div className={styles.stats}>
            {DUMMY_SUMMARY.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHead}>Recent projects</div>
            <ul>
              {DUMMY_SUMMARY.projects.map((p) => (
                <li key={p.name} className={styles.project}>
                  <span className={styles.projectIcon}>{p.initial}</span>
                  <span className={styles.projectInfo}>
                    <strong>{p.name}</strong>
                    <small>{p.tasks}</small>
                  </span>
                  <span className={`${styles.badge} ${styles[p.tone]}`}>
                    {p.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};
