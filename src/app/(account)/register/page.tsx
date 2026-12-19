import type { Metadata } from "next";
import { AccountForm } from "../account-form";

export const metadata: Metadata = {
  title: "Create an Orus Account",
  robots: { index: false },
};

export default function Register() {
  return <AccountForm mode="register" />;
}
