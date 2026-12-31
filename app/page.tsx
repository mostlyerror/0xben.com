import Image from "next/image";
import { site, socials } from "@/lib/site";

const link =
  "font-medium underline decoration-black/25 underline-offset-4 hover:decoration-current dark:decoration-white/30";

// The whole site. One screen: who this is and where to find him.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-5 px-6 py-16">
      <Image
        src={site.avatar}
        alt={site.name}
        width={72}
        height={72}
        priority
        className="size-[72px] rounded-full object-cover ring-1 ring-black/10 dark:ring-white/15"
      />
      <h1 className="text-2xl font-semibold tracking-tight">{site.name}</h1>
      <p className="leading-relaxed text-black/70 dark:text-white/70">
        👋 I&apos;ve been writing software for about 14 years. Today I run{" "}
        <a href="https://goodrobotco.com" className={link}>
          Good Robot Co
        </a>
        , a one-person shop consulting on a variety of technical projects from healthcare, to
        education, hospitality, and government agencies.
      </p>
      <p className="leading-relaxed text-black/70 dark:text-white/70">
        I draw and paint. It&apos;s my favorite thing. I also play pickleball and mahjong, run and
        work out, cook, travel slowly, and I&apos;m generally curious about everything. I will
        never stop learning and growing.
      </p>
      <p className="leading-relaxed text-black/70 dark:text-white/70">
        My dog Toby just turned 12 and we&apos;re cherishing our time together.
      </p>
      <nav className="flex gap-x-3 whitespace-nowrap text-[13px] sm:gap-x-5 sm:text-sm">
        {socials.map((s) => {
          const isHttp = s.href.startsWith("http");
          return (
            <a
              key={s.label}
              href={s.href}
              target={isHttp ? "_blank" : undefined}
              rel={isHttp ? "noopener noreferrer" : undefined}
              className={link}
            >
              {s.label}
            </a>
          );
        })}
      </nav>
    </main>
  );
}
