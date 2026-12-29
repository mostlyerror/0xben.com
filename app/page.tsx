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
        I&apos;ve been writing software for about 14 years. Today I run{" "}
        <a href="https://goodrobotco.com" className={link}>
          Good Robot Co
        </a>
        , a one-person shop. I&apos;ve built for an emergency shelter program, a tutoring agency,
        and orthotics and prosthetics clinics.
      </p>
      <p className="leading-relaxed text-black/70 dark:text-white/70">
        I&apos;m also working on a mahjong project. Learning, playing, scoring.
      </p>
      <p className="leading-relaxed text-black/70 dark:text-white/70">
        I paint in oils. It&apos;s my favorite thing. I also play pickleball and mahjong, travel
        slowly, run, write, and try to learn everything.
      </p>
      <p className="leading-relaxed text-black/70 dark:text-white/70">
        I find that the fear of creating and sharing my art to others closely mirrors the fear of
        vulnerability in relationships, and therefore is a blocker to true intimacy.
      </p>
      <p className="leading-relaxed text-black/70 dark:text-white/70">My dog Toby is 12.</p>
      <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
