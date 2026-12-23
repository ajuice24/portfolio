import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";
import { CopyEmailButton, Year } from "@/components/ui/footer-bits";
import { FruitStickers } from "@/components/ui/fruit-stickers";

const linkClass =
  "inline-flex min-h-11 cursor-pointer items-center text-lg text-muted-foreground transition-colors hover:text-accent";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-foreground/15 bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col px-6 pt-16 pb-8 md:px-10 md:pt-24">
        <div className="relative mx-auto w-full max-w-5xl pt-20 pb-40 md:py-28">
          <FruitStickers />
          <div className="relative text-center">
            <h2 className="font-display text-[clamp(3rem,9vw,6.75rem)] leading-[1.05] font-bold tracking-tighter">
              Thank you,{" "}
              <span
                className="inline-block -rotate-6 font-brush text-[0.8em] font-normal tracking-normal text-accent"
                style={{
                  textShadow:
                    "0 0.03em 0 color-mix(in oklch, var(--accent) 60%, black), 0 0.07em 0.04em var(--sticker-shadow)",
                }}
              >
                friend!
              </span>
            </h2>
            <p className="mx-auto mt-10 max-w-sm text-lg md:mt-12 leading-snug text-foreground/85">
              For looking through the work.
              <br />
              If something fits, say hello.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center justify-center gap-x-10 gap-y-3 md:mt-10 md:flex-row">
          <CopyEmailButton email={profile.email} />
          <nav aria-label="Elsewhere" className="flex items-center gap-8">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              LinkedIn
            </a>
          </nav>
        </div>

        <div className="mt-16 flex items-center justify-between gap-4 border-t border-foreground/15 pt-6 text-sm text-muted-foreground sm:text-base md:mt-20">
          <p className="min-w-0">
            © <Year /> {profile.name}
          </p>
          <a href="#top" className="group inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap transition-colors hover:text-accent">
            Back to top
            <span className="flex size-9 items-center justify-center rounded-full border border-foreground/25 transition-transform duration-200 group-hover:-translate-y-1 motion-reduce:transition-none">
              <ArrowUp className="size-4" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
