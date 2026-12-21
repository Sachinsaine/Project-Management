import styles from "./signin.module.css";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { IoLogoGithub } from "react-icons/io";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useContext, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { UserAuth } from "../../Context/AuthContext/AuthContext";

const SUMMARY = {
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

const userInfo = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter valid email"),

  password: z
    .string()
    .trim()
    .min(8, "Password must contain at least 8 characters")
    .max(16, "Password cannot exceed 16 characters"),
});

export const SignIn = () => {
  const [eye, setEye] = useState(false);
  const { setUser } = useContext(UserAuth);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(userInfo),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/signin`,
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            email: data.email,
            password: data.password,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to SignIn");
        return;
      }
      setUser(result.user);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("SIGNIN ERROR:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleEye = () => {
    setEye((prev) => !prev);
  };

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

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                {...register("email")}
                placeholder="you@company.com"
              />
              {errors.email && (
                <small className={styles.error}>{errors.email.message}</small>
              )}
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
                  type={eye ? "text" : "password"}
                  autoComplete="current-password"
                  {...register("password")}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={handleEye}
                >
                  {eye ? <FiEye /> : <FiEyeOff />}
                </button>
                {errors.password && (
                  <small className={styles.error}>
                    {errors.password.message}
                  </small>
                )}
              </div>
            </div>

            <label className={styles.check}>
              <input type="checkbox" name="remember" />
              <span>Keep me logged in on this device</span>
            </label>

            <button
              type="submit"
              className={styles.submit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "SignIn"}
            </button>
          </form>

          <p className={styles.switchText}>
            New to ProjectFlow? <Link to="/sign-up">Create an account</Link>
          </p>
        </div>
      </main>

      <aside className={styles.aside} aria-label="Workspace preview">
        <div className={styles.asideInner}>
          <h2>{SUMMARY.greeting}</h2>
          <p className={styles.asideText}>{SUMMARY.text}</p>

          <div className={styles.stats}>
            {SUMMARY.stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.panel}>
            <div className={styles.panelHead}>Recent projects</div>
            <ul>
              {SUMMARY.projects.map((p) => (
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
