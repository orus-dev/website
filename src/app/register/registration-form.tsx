"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { createClient, type AuthError } from "@supabase/supabase-js";
import { Icon } from "@/components/icon";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const unavailable = "Registration is temporarily unavailable. Please try again later.";
const heading = "text-[34px] leading-[1.12] font-[510] tracking-[-.04em] tablet:text-[40px]";
const input = "mt-2 h-12 w-full rounded-[9px] border border-muted/45 bg-surface px-3.5 text-base font-normal text-primary";

function registrationError(error: AuthError) {
  if (error.status === 429) return "Too many requests. Please wait before trying again.";
  if (error.status === 403) return "Registration is limited to invited testers. Check your email address.";
  switch (error.code) {
    case "email_address_invalid":
      return "Enter a valid email address.";
    case "validation_failed":
      return "Check your email address and password, then try again.";
    case "weak_password":
      return "Choose a stronger password. Try a longer, unique passphrase.";
    case "signup_disabled":
    case "email_provider_disabled":
      return unavailable;
    default:
      return "We couldn’t complete registration. Please try again.";
  }
}

export function RegistrationForm() {
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const password = useRef<HTMLInputElement>(null);
  const client = useRef<ReturnType<typeof createClient> | null>(null);

  async function register(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !url || !key || !password.current) return;

    setError("");
    setPending(true);
    try {
      client.current ??= createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      const { data, error } = await client.current.auth.signUp({
        email: email.trim(),
        password: password.current.value,
      });

      // Supabase can also return an obfuscated success for an existing address.
      if (error && error.code !== "user_already_exists" && error.code !== "email_exists") {
        setError(registrationError(error));
      } else if (!error && (!data.user || data.session)) {
        // Email confirmation must be enabled on the project.
        setError(unavailable);
      } else {
        setSubmitted(true);
        setShowPassword(false);
      }
    } catch {
      setError(unavailable);
    } finally {
      setPending(false);
    }
  }

  if (submitted) {
    return (
      <section role="status" tabIndex={-1} ref={(node) => node?.focus()}>
        <h1 className={heading}>Check your email</h1>
        <p className="mt-4 text-secondary">
          If <strong className="font-medium wrap-anywhere text-primary">{email.trim()}</strong> is
          eligible for a new account, you’ll receive a one-time code. Use it to verify your email address.
        </p>
        <button
          type="button" onClick={() => setSubmitted(false)}
          className="mt-7 text-sm font-medium underline underline-offset-4"
        >
          Change email address
        </button>
      </section>
    );
  }

  return (
    <>
      <h1 className={heading}>Create your<br />Orus Account</h1>
      <p className="mt-4 text-secondary">Use your existing email address. We’ll send you a verification code.</p>
      <form onSubmit={register} onChange={() => setError("")} className="mt-8">
        <fieldset disabled={pending || !url || !key} className="grid gap-5 text-sm font-medium">
          <label>
            Email address
            <input
              className={input} type="email" autoComplete="email" required
              value={email} onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <div>
            <label htmlFor="password">Password</label>
            <div className="relative">
              <input
                ref={password} id="password" className={input + " pr-20"}
                type={showPassword ? "text" : "password"} autoComplete="new-password" required
              />
              <button
                type="button" className="absolute inset-y-0 right-0 mt-2 px-4 text-muted hover:text-primary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}<span className="sr-only"> password</span>
              </button>
            </div>
          </div>
          {(!url || !key) && <p className="font-normal text-secondary">{unavailable}</p>}
          {error && <p role="alert" className="font-normal text-red-300 light:text-red-700">{error}</p>}
          <button
            type="submit" aria-busy={pending}
            className="action mt-2 w-full justify-center disabled:cursor-not-allowed disabled:opacity-70 aria-busy:cursor-wait"
          >
            {pending ? "Submitting…" : "Create account"}
            {!pending && <Icon name="arrow" />}
          </button>
        </fieldset>
      </form>
    </>
  );
}
