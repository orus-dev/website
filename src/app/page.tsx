import Image from "next/image";
import { Icon } from "@/components/icon";
import { ProductCard } from "@/components/product-card";
import { SocialLinks } from "@/components/social-links";
import { ThemeToggle } from "@/components/theme-toggle";

function Header() {
  return (
    <header className="border-b border-line">
      <nav
        aria-label="Main"
        className="wrap flex h-[74px] items-center gap-4 text-sm font-[450] text-secondary max-[361px]:gap-[11px] max-[361px]:text-[13px] tablet:gap-[clamp(24px,2.8vw,44px)] tablet:text-[15px] cards:h-[84px]"
      >
        <a href="#top" aria-label="Orus home" className="mr-auto">
          <Image
            src="/assets/orus.svg" alt="Orus" width={87} height={30}
            className="h-auto w-[68px] max-[361px]:w-[55px] tablet:w-[87px]"
          />
        </a>
        <a href="#products" className="hover:text-primary">Products</a>
        <a href="#philosophy" className="hover:text-primary">Philosophy</a>
        <div className="hidden items-center gap-[inherit] tablet:flex">
          <SocialLinks />
        </div>
        <div className="flex items-center tablet:before:mr-3 tablet:before:h-5 tablet:before:border-l tablet:before:border-line">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section
      aria-labelledby="headline"
      className="grid gap-[54px] pt-14 pb-[50px] tablet:flex tablet:items-center tablet:justify-between tablet:gap-0 tablet:py-[clamp(68px,5.65vw,86px)]"
    >
      <div className="flex-none">
        <h1
          id="headline"
          className="text-[clamp(35px,11.5vw,62px)] leading-[1.06] font-[510] tracking-[-.049em] tablet:text-[clamp(48px,5.8vw,82px)] tablet:leading-[1.04]"
        >
          Focused tools.<br />
          <span className="text-muted">One ecosystem.</span>
        </h1>
        <p className="mt-5 mb-[26px] max-w-[26em] text-[17px] text-secondary tablet:mt-[26px] tablet:mb-[34px] tablet:max-w-[23em] tablet:text-[clamp(16px,1.41vw,20px)] wide:max-w-[25.5em]">
          Orus builds software for productivity and security, with a shared design language across every app.
        </p>
        <a className="action group" href="#products">
          Explore products
          <Icon name="arrow" className="size-5 rotate-90 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5" />
        </a>
      </div>
      <div className="sculpture relative mx-auto w-[74%] tablet:mr-[1%] tablet:ml-0 tablet:w-[39%] wide:mr-[3.4%] light:after:opacity-40">
        <Image
          src="/assets/cut.webp" alt="" width={1264} height={1226}
          preload unoptimized className="h-auto w-full"
        />
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="border-t border-line py-12 max-[461px]:pt-[34px] cards:pt-11 cards:pb-[88px]">
      <h2 id="products-title">Products</h2>
      <div className="mt-6 grid gap-4 tablet:mt-[30px] cards:grid-cols-3 cards:gap-3 wide:gap-[clamp(14px,1.5vw,22px)]">
        <ProductCard
          name="Orus Mail"
          icon="mail"
          summary="One inbox for all your accounts."
          preview="/assets/inbox.svg"
          status="Productivity · Prototype"
        >
          <p>
            Checking two email accounts can mean keeping two apps open. We’re designing Mail
            to bring those accounts into one inbox while keeping the sending address clear in every reply.
          </p>
          <p>
            In the prototype, <kbd>J</kbd> and <kbd>K</kbd> move through the inbox.
            Press <kbd>Space</kbd> to preview a message or <kbd>R</kbd> to start a reply.
          </p>
        </ProductCard>

        <ProductCard
          name="Orus Calendar"
          icon="calendar"
          summary="Your calendars, side by side."
          preview="/assets/week.svg"
          status="Productivity · Concept"
        >
          <p>
            Calendar is the next app we’re exploring after Mail. The idea is to see work
            and personal schedules side by side and spot conflicts before accepting an invitation.
          </p>
          <p>
            Opening an invite from Mail should take you straight to that time in Calendar,
            with the same shortcuts for searching and moving between accounts.
          </p>
        </ProductCard>

        <ProductCard
          name="Ghost Net"
          icon="ghost"
          summary="An open protocol for private networks."
          preview="/assets/network.svg"
          status="Security · Open specification"
        >
          <p>
            Ghost Net is an Orus research project on privacy in networked applications.
            Its specification explores how services can recognize a returning user through
            a cryptographic key without asking for personal details.
          </p>
          <a className="action mt-[26px]" href="https://github.com/orus-dev/ghostnet" target="_blank" rel="noopener noreferrer">
            Read the specification
            <Icon name="arrow" className="size-5 -rotate-45" />
          </a>
        </ProductCard>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="grid gap-8 border-t border-line py-12 cards:grid-cols-[1fr_2fr] cards:gap-0 cards:pt-[82px] cards:pb-[108px]"
    >
      <h2 id="philosophy-title">Philosophy</h2>
      <div className="copy max-w-[650px]">
        <h3 className="mb-6 text-[clamp(25px,2.5vw,34px)] leading-[1.2] font-[490] tracking-[-.032em]">
          Every app has its own job.<br />
          <span className="text-muted">What you learn in one should carry over.</span>
        </h3>
        <p>
          Reading a thread and planning a week call for different layouts. That’s why we’re
          designing Mail and Calendar as separate apps. The shortcuts you use to search,
          switch accounts or run a command should feel familiar in both.
        </p>
        <p>
          Our roots are in open source security software. We publish projects like Ghost Net
          so anyone can read the design, question its assumptions and help improve it.
        </p>
        <a
          className="mt-[26px] inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline"
          href="https://github.com/orgs/orus-dev/repositories" target="_blank" rel="noopener noreferrer"
        >
          Explore our repositories
          <Icon name="arrow" className="size-5 -rotate-45" />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line py-7 text-[13px] text-secondary tablet:gap-x-6 tablet:py-9 tablet:text-sm">
      <a href="#top" aria-label="Orus home">
        <Image src="/assets/orus.svg" alt="Orus" width={64} height={22} className="h-auto max-[361px]:w-[55px]" />
      </a>
      <span>© 2026 Orus</span>
      <nav aria-label="Social profiles" className="order-last flex w-full gap-6 tablet:order-none tablet:ml-auto tablet:w-auto">
        <SocialLinks />
      </nav>
      <a href="#top" className="ml-auto inline-flex items-center gap-1.5 hover:text-primary tablet:ml-4">
        Back to top <Icon name="arrow" className="size-5 -rotate-90" />
      </a>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="wrap">
        <Hero />
        <Products />
        <Philosophy />
      </main>
      <Footer />
    </>
  );
}
