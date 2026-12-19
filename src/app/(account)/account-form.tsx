"use client";

import { useEffect, useRef, useState } from "react";
import { createClient, type AuthError } from "@supabase/supabase-js";
import { Icon } from "@/components/icon";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const registrationUnavailable = "Registration is temporarily unavailable. Please try again later.";
const signInUnavailable = "Sign-in is temporarily unavailable. Please try again later.";
const heading = "text-[34px] leading-[1.12] font-[510] tracking-[-.04em] tablet:text-[40px]";
const input = "mt-2 h-12 w-full rounded-[9px] border border-muted/45 bg-surface px-3.5 text-base font-normal text-primary";
const link = "text-sm font-medium underline underline-offset-4 hover:text-secondary";

type Mode = "register" | "sign-in";
type Action = Mode | "verify" | "resend";
type Step = "credentials" | "verify" | "verified" | "signed-in";

function requestError(action: Action, error: AuthError) {
  if (error.status === 429) return "Too many requests. Please wait before trying again.";
  if (error.code === "email_address_invalid") return "Enter a valid email address.";
  if (action === "sign-in") {
    if (error.code === "invalid_credentials") return "Incorrect email or password. Please try again.";
    return signInUnavailable;
  }
  if (action === "verify") {
    if (error.code === "otp_expired" || error.code === "validation_failed" || error.status === 403) {
      return "This code is invalid or expired. Check the address and latest code, or request a new one.";
    }
    return "We couldn’t verify your email. Please try again.";
  }
  if (action === "resend") return "We couldn’t send another code. Please try again later.";
  if (error.status === 403) return "Registration is limited to invited testers. Check your email address.";
  switch (error.code) {
    case "user_already_exists":
    case "email_exists":
      return "This email address is already registered. No new code was sent.";
    case "validation_failed":
      return "Check your email address and password, then try again.";
    case "weak_password":
      return "Choose a stronger password. Try a longer, unique passphrase.";
    case "signup_disabled":
    case "email_provider_disabled":
      return registrationUnavailable;
    default:
      return "We couldn’t complete registration. Please try again.";
  }
}

export function AccountForm({ mode }: { mode: Mode }) {
  const [step, setStep] = useState<Step>("credentials");
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState<Action | null>(null);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const address = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  const code = useRef<HTMLInputElement>(null);
  const client = useRef<ReturnType<typeof createClient> | null>(null);
  const signingIn = mode === "sign-in";
  const unavailable = signingIn ? signInUnavailable : registrationUnavailable;

  useEffect(() => {
    if (step === "verify") {
      const field = address.current?.value ? code : address;
      field.current?.focus();
    }
  }, [step]);

  function clearFeedback() {
    setError("");
    setResent(false);
  }

  function goTo(next: Step) {
    clearFeedback();
    setShowPassword(false);
    setStep(next);
  }

  async function discardSession() {
    if (!client.current) return;
    // Never reuse a verification session if Supabase can't revoke it.
    const { auth } = client.current;
    try {
      const { error } = await auth.signOut({ scope: "local" });
      if (!error) return;
    } catch {
      // The client holds the only in-memory copy of this session.
    }
    client.current = null;
    await auth.dispose();
  }

  async function request(action: Action) {
    if (pending || !url || !key || !address.current?.reportValidity()) return;

    clearFeedback();
    setPending(action);
    try {
      client.current ??= createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      const { auth } = client.current;
      const trimmedEmail = email.trim();

      if (action === "sign-in" || action === "register") {
        if (!password.current) return;
        const credentials = { email: trimmedEmail, password: password.current.value };
        if (action === "register") {
          const { data, error } = await auth.signUp(credentials);
          if (error) {
            setError(requestError(action, error));
          } else if (!data.user || data.session) {
            // Email confirmation must be enabled on the project.
            if (data.session) await discardSession();
            setError(registrationUnavailable);
          } else {
            goTo("verify");
          }
          return;
        }

        const { data, error } = await auth.signInWithPassword(credentials);
        if (error?.code === "email_not_confirmed") {
          goTo("verify");
        } else if (error) {
          setError(requestError(action, error));
        } else if (data.session && data.user.email && data.user.email_confirmed_at) {
          setEmail(data.user.email);
          goTo("signed-in");
        } else {
          if (data.session) await discardSession();
          setError(signInUnavailable);
        }
        return;
      }

      if (action === "resend") {
        const { error } = await auth.resend({ type: "signup", email: trimmedEmail });
        if (error) {
          setError(requestError(action, error));
        } else {
          if (code.current) code.current.value = "";
          setResent(true);
        }
        return;
      }

      if (!code.current) return;
      const { data, error } = await auth.verifyOtp({
        type: "email",
        email: trimmedEmail,
        token: code.current.value.trim(),
      });
      if (data.session) await discardSession();
      if (error) {
        setError(requestError(action, error));
      } else if (data.user?.email_confirmed_at) {
        goTo("verified");
      } else {
        setError("We couldn’t confirm this address. Please try again.");
      }
    } catch {
      setError(action === "register" ? unavailable : "We couldn’t reach Orus. Please try again.");
    } finally {
      setPending(null);
    }
  }

  if (step === "signed-in") {
    return (
      <section role="status" tabIndex={-1} ref={(node) => node?.focus()}>
        <h1 className={heading}>You’re signed in</h1>
        <p className="mt-4 text-secondary">
          Orus Account <strong className="block font-medium wrap-anywhere text-primary">{email}</strong>
        </p>
        <a href="/" className="action mt-7">Return to Orus <Icon name="arrow" /></a>
      </section>
    );
  }

  if (step === "verified") {
    return (
      <section role="status" tabIndex={-1} ref={(node) => node?.focus()}>
        <h1 className={heading}>Email verified</h1>
        <p className="mt-4 text-secondary">
          Your Orus Account is ready. Use <strong className="font-medium wrap-anywhere text-primary">{email.trim()}</strong> and
          your password to sign in.
        </p>
        {signingIn ? (
          <button type="button" className="action mt-7" onClick={() => goTo("credentials")}>
            Sign in <Icon name="arrow" />
          </button>
        ) : (
          <a href="/sign-in" className="action mt-7">Sign in <Icon name="arrow" /></a>
        )}
      </section>
    );
  }

  const verifying = step === "verify";
  const busy = pending !== null;
  const title = signingIn ? <>Sign in to your<br />Orus Account</> : <>Create your<br />Orus Account</>;
  const description = signingIn
    ? "Use your registered email address and password."
    : "Use your existing email address. We’ll send you a verification code.";
  const submitLabel = signingIn
    ? (busy ? "Signing in…" : "Sign in")
    : (busy ? "Submitting…" : "Create account");
  return (
    <>
      <h1 className={heading}>{verifying ? "Verify your email" : title}</h1>
      <p className="mt-4 text-secondary">
        {verifying
          ? "Enter the latest code from Orus to verify your email before signing in."
          : description}
      </p>
      <form
        className="mt-8"
        onChange={clearFeedback}
        onSubmit={(event) => {
          event.preventDefault();
          void request(verifying ? "verify" : mode);
        }}
      >
        <fieldset disabled={busy || !url || !key} className="grid gap-5 text-sm font-medium">
          <label>
            Email address
            <input
              ref={address} className={input} type="email" autoComplete={signingIn && !verifying ? "username" : "email"} required
              value={email} onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          {verifying ? (
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="code">Verification code</label>
                <button type="button" className={link} onClick={() => request("resend")}>
                  {pending === "resend" ? "Sending…" : "Resend code"}
                </button>
              </div>
              <input
                ref={code} id="code" className={input + " tracking-[.16em] tabular-nums"}
                type="text" inputMode="numeric" autoComplete="one-time-code"
                pattern="[0-9]+" title="Enter the digits from your email" required
              />
              {resent && (
                <p role="status" className="mt-3 font-normal text-secondary">
                  If this address is awaiting verification, a new code is on its way.
                </p>
              )}
            </div>
          ) : (
            <div>
              <label htmlFor="password">Password</label>
              <div className="relative">
                <input
                  ref={password} id="password" className={input + " pr-20"}
                  type={showPassword ? "text" : "password"} autoComplete={signingIn ? "current-password" : "new-password"} required
                />
                <button
                  type="button" className="absolute inset-y-0 right-0 mt-2 px-4 text-muted hover:text-primary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}<span className="sr-only"> password</span>
                </button>
              </div>
            </div>
          )}
          {(!url || !key) && <p className="font-normal text-secondary">{unavailable}</p>}
          {error && <p role="alert" className="font-normal text-red-300 light:text-red-700">{error}</p>}
          <button
            type="submit" aria-busy={busy}
            className="action mt-2 w-full justify-center disabled:cursor-not-allowed disabled:opacity-70 aria-busy:cursor-wait"
          >
            {verifying
              ? (pending === "verify" ? "Verifying…" : "Verify email")
              : submitLabel}
            {!busy && <Icon name="arrow" />}
          </button>
          {verifying ? (
            <button type="button" className={link + " justify-self-center"} onClick={() => goTo("credentials")}>
              {signingIn ? "Back to sign in" : "Back to registration"}
            </button>
          ) : signingIn ? (
            <a href="/register" className={link + " justify-self-center"}>Create an Orus Account</a>
          ) : (
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              <button type="button" className={link} onClick={() => goTo("verify")}>Continue email verification</button>
              <a href="/sign-in" className={link}>Sign in</a>
            </div>
          )}
        </fieldset>
      </form>
    </>
  );
}
