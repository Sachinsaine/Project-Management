import { useForm } from "react-hook-form";
import styles from "./signup.module.css";
import { FcGoogle } from "react-icons/fc";
import { IoLogoGithub } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useState } from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";
import toast from "react-hot-toast";

const HIGHLIGHTS = [
  "Create unlimited projects and tasks",
  "Invite your team in one click",
  "Track progress with live dashboards",
];

const STATS = [
  { value: "12k+", label: "Teams onboarded" },
  { value: "48k", label: "Tasks completed this week" },
];

const TESTIMONIAL = {
  quote:
    "We moved our whole product team to ProjectFlow in an afternoon. Deadlines finally feel under control.",
  name: "Priya Sharma",
  role: "Product Manager, Nimbus Labs",
  initials: "PS",
};

const signUpSchema = z
  .object({
    name: z.string().trim().min(3, "Name must contain at least 3 characters"),
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Enter a valid email"),
    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .max(16, "Password cannot exceed 16 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    agree: z.boolean().refine((value) => value === true, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const Signup = () => {
  const [password, setPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },
  });

  const handlePassword = () => {
    setPassword((prev) => !prev);
  };

  const handleConfirmPassword = () => {
    setConfirmPassword((prev) => !prev);
  };

  const onSubmit = async (data) => {
    console.log(data);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/signup`,
        {
          method: "POST",
          headers: {
            "Content-type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            password: data.password,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error || "Signup failed");
        return;
      }

      toast.success("SignUp successfull! Please SignIn");
      reset();
      navigate("/sign-in");
    } catch (error) {
      console.log("SignUp Error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };
  return (
    <div className={styles.signup}>
      <main className={styles.main}>
        <div className={styles.card}>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>
            Start organizing your projects in minutes. No credit card needed.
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
            <span>or sign up with email</span>
          </div>

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.field}>
              <label htmlFor="fullName">Full name</label>
              <input
                type="text"
                autoComplete="name"
                placeholder="John Doe"
                {...register("name")}
              />
              {errors.name && (
                <small className={styles.error}>{errors.name.message}</small>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Work email</label>
              <input
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                {...register("email")}
              />
              {errors.email && (
                <small className={styles.error}>{errors.email.message}</small>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <div className={styles.inputWrap}>
                <input
                  type={password ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  {...register("password")}
                />
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={handlePassword}
                >
                  {password ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
              {errors.password && (
                <small className={styles.error}>
                  {errors.password.message}
                </small>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className={styles.inputWrap}>
                <input
                  type={confirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={handleConfirmPassword}
                >
                  {confirmPassword ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
              {errors.confirmPassword && (
                <small className={styles.error}>
                  {errors.confirmPassword.message}
                </small>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.check}>
                <input type="checkbox" {...register("agree")} />
                <span>
                  I agree to the <a href="/terms">Terms of Service</a> and{" "}
                  <a href="/privacy">Privacy Policy</a>.
                </span>
              </label>
              {errors.agree && (
                <small className={styles.error}>{errors.agree.message}</small>
              )}
            </div>

            <button
              type="submit"
              className={styles.submit}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Create account"}
            </button>
          </form>

          <p className={styles.switchText}>
            Already have an account? <Link to="/sign-in">SignIn</Link>
          </p>
        </div>
      </main>

      <aside className={styles.aside} aria-label="About ProjectFlow">
        <div className={styles.asideInner}>
          <h2>Your workspace, organized.</h2>
          <ul className={styles.highlights}>
            {HIGHLIGHTS.map((text) => (
              <li key={text}>
                <span className={styles.highlightIcon}>
                  <IoIosCheckmarkCircle size={20} />
                </span>
                {text}
              </li>
            ))}
          </ul>

          <div className={styles.stats}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>

          <figure className={styles.quote}>
            <blockquote>{TESTIMONIAL.quote}</blockquote>
            <figcaption>
              <span className={styles.avatar}>{TESTIMONIAL.initials}</span>
              <span>
                <strong>{TESTIMONIAL.name}</strong>
                <small>{TESTIMONIAL.role}</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </aside>
    </div>
  );
};
