import type { Metadata } from "next";
import { AccountForm } from "../account-form";

export const metadata: Metadata = {
  title: "Sign in to Orus",
  robots: { index: false },
};

export default function SignIn() {
  return <AccountForm mode="sign-in" />;
}
