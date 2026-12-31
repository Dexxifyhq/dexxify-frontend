import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/**
 * Shared layout for the legal pages (privacy, terms, AML), following the
 * Anchor legal pages: a large title, a box of links
 * to every section, an introduction, then numbered sections made of numbered
 * clauses, and the site footer with its call to action.
 *
 * Bracketed [PLACEHOLDERS] in the content are decisions for the business or
 * its lawyer; they stay visible on purpose until filled in.
 */

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** A numbered clause: bold number, then the text. */
export function Clause({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="mt-4 text-[15px] leading-[1.75] text-[#4A4A4A] md:text-[16px]">
      <span className="mr-2 font-semibold text-[#0A0A0A]">{n}</span>
      {children}
    </p>
  );
}

/** A bulleted list nested under a clause. */
export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-6 text-[15px] leading-[1.7] text-[#4A4A4A] marker:text-[#BDBDBD] md:pl-10 md:text-[16px]">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** Bold label inside a clause or list item. */
export function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-[#0A0A0A]">{children}</strong>;
}

/** An inline link in body text. */
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-[#0A0A0A] underline underline-offset-2 hover:no-underline">
      {children}
    </a>
  );
}

/** A mailto link showing the address. */
export function Mail({ to }: { to: string }) {
  return <TextLink href={`mailto:${to}`}>{to}</TextLink>;
}

/**
 * The page. `before` renders between the navbar and the document (the AML
 * page uses it for its compliance hero). When it's present, that block owns
 * the page's h1 and the document title becomes an h2.
 */
export default function LegalDocument({
  title,
  intro,
  sections,
  before,
}: {
  title: string;
  intro: React.ReactNode;
  sections: LegalSection[];
  before?: React.ReactNode;
}) {
  const Title = before ? "h2" : "h1";
  return (
    <main className="bg-white">
      <Navbar />
      {before}

      <article className="mx-auto max-w-[880px] px-8 pb-24 pt-14 md:px-6 md:pt-24">
        {/* Title */}
        <Title className="text-[40px] font-normal leading-[1.1] tracking-[-1.2px] text-[#0A0A0A] md:text-[58px] md:tracking-[-2px]">
          {title}
        </Title>

        {/* Section links */}
        <nav aria-label="On this page" className="mt-12 rounded-2xl bg-[#F7F7F7] p-6 md:p-8">
          <h2 className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#767676]">
            On this page
          </h2>
          <ol className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex items-baseline gap-3 text-[15px] text-[#0A0A0A] hover:text-[#767676]"
                >
                  <span className="w-5 shrink-0 text-[13px] tabular-nums text-[#9A9A9A]">
                    {i + 1}
                  </span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Introduction */}
        <div className="mt-12 text-[17px] leading-[1.7] text-[#0A0A0A] md:text-[19px]">{intro}</div>

        {/* Numbered sections */}
        {sections.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-heading`}
            className="mt-14 scroll-mt-8 border-t border-[#EEEEEE] pt-10"
          >
            <h2
              id={`${s.id}-heading`}
              className="text-[24px] font-medium leading-[1.25] tracking-[-0.5px] text-[#0A0A0A] md:text-[28px]"
            >
              {i + 1}. {s.title}
            </h2>
            {s.body}
          </section>
        ))}
      </article>

      <Footer />
    </main>
  );
}
