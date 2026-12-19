"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { createClient, type AuthError } from "@supabase/supabase-js";
import { Icon } from "@/components/icon";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const unavailable = "Registration is temporarily unavailable. Please try again later.";
const heading = "text-[34px] leading-[1.12] font-[510] tracking-[-.04em] tablet:text-[40px]";
const input = "mt-2 h-12 w-full rounded-[9px] border border-muted/45 bg-surface px-3.5 text-base font-normal text-primary";
const link = "text-sm font-medium underline underline-offset-4 hover:text-secondary";

type Action = "register" | "verify" | "resend";
type Step = "register" | "verify" | "verified";

function requestError(action: Action, error: AuthError) {
  if (error.status === 429) return "Too many requests. Please wait before trying again.";
  if (error.code === "email_address_invalid") return "Enter a valid email address.";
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
      return unavailable;
    default:
      return "We couldn’t complete registration. Please try again.";
  }
}

export function RegistrationForm() {
  const [step, setStep] = useState<Step>("register");
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState<Action | null>(null);
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const address = useRef<HTMLInputElement>(null);
  const password = useRef<HTMLInputElement>(null);
  const code = useRef<HTMLInputElement>(null);
  const client = useRef<ReturnType<typeof createClient> | null>(null);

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

      if (action === "register") {
        if (!password.current) return;
        const { data, error } = await auth.signUp({
          email: trimmedEmail,
          password: password.current.value,
        });

        if (error) {
          setError(requestError(action, error));
        } else if (!data.user || data.session) {
          // Email confirmation must be enabled on the project.
          setError(unavailable);
        } else {
          goTo("verify");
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
      if (error) {
        setError(requestError(action, error));
      } else if (data.user?.email_confirmed_at) {
        goTo("verified");
        // Verification issues a session. End only this session, leaving other devices alone.
        if (data.session) await auth.signOut({ scope: "local" });
      } else {
        setError("We couldn’t confirm this address. Please try again.");
      }
    } catch {
      setError(action === "register" ? unavailable : "We couldn’t reach Orus. Please try again.");
    } finally {
      setPending(null);
    }
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step !== "verified") void request(step);
  }

  if (step === "verified") {
    return (
      <section role="status" tabIndex={-1} ref={(node) => node?.focus()}>
        <h1 className={heading}>Email verified</h1>
        <p className="mt-4 text-secondary">
          Your Orus Account is ready. Use <strong className="font-medium wrap-anywhere text-primary">{email.trim()}</strong> and
          your password to sign in.
        </p>
        <a href="/" className="action mt-7">Return to Orus <Icon name="arrow" /></a>
      </section>
    );
  }

  const verifying = step === "verify";
  const busy = pending !== null;
  return (
    <>
      <h1 className={heading}>{verifying ? "Verify your email" : <>Create your<br />Orus Account</>}</h1>
      <p className="mt-4 text-secondary">
        {verifying
          ? "Enter the email address you registered with and the latest code from Orus."
          : "Use your existing email address. We’ll send you a verification code."}
      </p>
      <form onSubmit={submit} onChange={clearFeedback} className="mt-8">
        <fieldset disabled={busy || !url || !key} className="grid gap-5 text-sm font-medium">
          <label>
            Email address
            <input
              ref={address} className={input} type="email" autoComplete="email" required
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
          )}
          {(!url || !key) && <p className="font-normal text-secondary">{unavailable}</p>}
          {error && <p role="alert" className="font-normal text-red-300 light:text-red-700">{error}</p>}
          <button
            type="submit" aria-busy={busy}
            className="action mt-2 w-full justify-center disabled:cursor-not-allowed disabled:opacity-70 aria-busy:cursor-wait"
          >
            {verifying
              ? (pending === "verify" ? "Verifying…" : "Verify email")
              : (pending === "register" ? "Submitting…" : "Create account")}
            {!busy && <Icon name="arrow" />}
          </button>
          <button type="button" className={link + " justify-self-center"} onClick={() => goTo(verifying ? "register" : "verify")}>
            {verifying ? "Back to registration" : "Continue email verification"}
          </button>
        </fieldset>
      </form>
    </>
  );
}
