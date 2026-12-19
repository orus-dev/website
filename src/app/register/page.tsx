import type { Metadata } from "next";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { RegistrationForm } from "./registration-form";

export const metadata: Metadata = {
  title: "Create an Orus Account",
  robots: { index: false },
};

export default function Register() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="wrap flex h-[74px] items-center justify-between text-muted cards:h-[84px]">
        <a href="/" aria-label="Orus home">
          <Image src="/assets/orus.svg" alt="Orus" width={76} height={26} />
        </a>
        <ThemeToggle />
      </header>
      <main className="wrap flex flex-1 items-center justify-center gap-12 pt-8 pb-28 wide:justify-evenly">
        <div className="w-full max-w-[400px]">
          <RegistrationForm />
        </div>
        <div className="sculpture relative hidden w-[37%] light:after:opacity-40 cards:block">
          <Image src="/assets/cut.webp" alt="" width={1264} height={1226} unoptimized />
        </div>
      </main>
    </div>
  );
}
