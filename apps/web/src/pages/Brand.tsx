import { Download } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { Seal } from "../components/Logo.tsx";
import { Badge, Card, PageHeader, SectionTitle } from "../components/ui.tsx";

/** The palette, with both themes' values exactly as `index.css` defines them. */
const COLORS: readonly { name: string; light: string; dark: string; usage: string }[] = [
  {
    name: "paper",
    light: "#f7f3ec",
    dark: "#121115",
    usage: "The page. Warm paper by day, sumi ink by night.",
  },
  {
    name: "surface",
    light: "#fffdf9",
    dark: "#1a191e",
    usage: "Cards and fields that sit on the page.",
  },
  {
    name: "surface-2",
    light: "#f2ece2",
    dark: "#232128",
    usage: "Insets: code, chips, the inside of a card.",
  },
  { name: "line", light: "#e3dacd", dark: "#312e36", usage: "Hairlines and card borders." },
  { name: "ink", light: "#1b1815", dark: "#f3eee7", usage: "Headings and amounts." },
  { name: "ink-2", light: "#4c453e", dark: "#c4bcb1", usage: "Body text." },
  {
    name: "ink-3",
    light: "#675e54",
    dark: "#9d958a",
    usage: "Labels, captions, the quiet line under a figure.",
  },
  {
    name: "shu",
    light: "#c23a22",
    dark: "#ff6b4f",
    usage: "Vermilion, the seal's red: the brand and the one primary action on a screen.",
  },
  {
    name: "shu-ink",
    light: "#a52f19",
    dark: "#ff8a72",
    usage: "Vermilion as text: links and eyebrows.",
  },
  {
    name: "ok",
    light: "#2c6a4c",
    dark: "#7ccaa1",
    usage: "A state only: backed, paid, confirmed.",
  },
  {
    name: "warn",
    light: "#845400",
    dark: "#e8b45a",
    usage: "A state only: syncing, not yet configured.",
  },
  {
    name: "bad",
    light: "#a2231b",
    dark: "#ff8b80",
    usage: "A state only: refused, short, failed.",
  },
];

/** WCAG relative luminance of a #rrggbb colour. */
function luminance(hex: string): number {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

/** The WCAG contrast ratio between two colours, to two decimals. */
function contrast(a: string, b: string): string {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
}

const PAIRS: readonly { text: string; ground: string; role: string }[] = [
  { text: "ink", ground: "paper", role: "Headings" },
  { text: "ink-2", ground: "surface", role: "Body text on a card" },
  { text: "ink-3", ground: "paper", role: "Captions" },
  { text: "shu-ink", ground: "paper", role: "Links and eyebrows" },
  { text: "ok", ground: "surface", role: "A confirmed state" },
];

const hexOf = (name: string, theme: "light" | "dark"): string => {
  const c = COLORS.find((x) => x.name === name);
  if (!c) throw new Error(`no colour ${name}`);
  return c[theme];
};

const VOICE: readonly { rule: string; write: string; avoid: string }[] = [
  {
    rule: "Say what the chain sees, and what it does not.",
    write:
      "The chain records that this invoice was paid. It does not record the amount, you, or the merchant.",
    avoid: "Fully anonymous, untraceable payments.",
  },
  {
    rule: "State the limits in the same voice as the features.",
    write: "Test networks, experimental, not audited by a human.",
    avoid: "Bank-grade security.",
  },
  {
    rule: "Name things by what people do, not by how the system works.",
    write: "Add dollars · Withdraw · Pay with a Kinko card",
    avoid: "Initiate deposit request · Execute burn",
  },
  {
    rule: "Give the number, exactly, with where it came from.",
    write: "$107.00 held, $87.00 in circulation, read from both chains.",
    avoid: "Over-collateralised and fully secure.",
  },
];

const DOWNLOADS: readonly { file: string; label: string; detail: string }[] = [
  { file: "kinko-seal.svg", label: "Seal", detail: "SVG, any size" },
  { file: "kinko-seal-1024.png", label: "Seal", detail: "PNG, 1024 px, transparent" },
  {
    file: "kinko-lockup-on-light.png",
    label: "Seal and wordmark, for light grounds",
    detail: "PNG, transparent",
  },
  {
    file: "kinko-lockup-on-dark.png",
    label: "Seal and wordmark, for dark grounds",
    detail: "PNG, transparent",
  },
];

function Section({
  id,
  title,
  children,
  aside,
}: {
  id: string;
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-12 first:mt-0">
      <SectionTitle aside={aside}>
        <span id={`${id}-title`}>{title}</span>
      </SectionTitle>
      {children}
    </section>
  );
}

function Swatch({ name, light, dark, usage }: (typeof COLORS)[number]) {
  return (
    <li className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="h-20 border-b border-line" style={{ background: `var(--color-${name})` }} />
      <div className="p-4">
        <p className="font-mono text-sm text-ink">{name}</p>
        <p className="mt-1 font-mono text-xs text-ink-3">
          {light} · {dark}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-2">{usage}</p>
      </div>
    </li>
  );
}

export default function Brand() {
  return (
    <div>
      <PageHeader eyebrow="Brand" title="The Kinko brand kit">
        Everything needed to write about Kinko or show it: the seal, the colours, the type and the
        voice. The values here are the ones the app itself uses, in both of its themes.
      </PageHeader>

      <Section id="name" title="The name">
        <Card className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <p className="font-display text-6xl leading-none text-ink" lang="ja">
            金庫
          </p>
          <div className="max-w-xl text-base leading-relaxed text-ink-2">
            <p>
              <span className="font-semibold text-ink">Kinko</span> is Japanese for a safe: 金,
              gold, and 庫, a storehouse. The seal is a hanko, the red stamp that signs a document
              in Japan, cut with the character for gold.
            </p>
            <p className="mt-3">
              Write it <span className="font-semibold text-ink">Kinko</span>, capital K, one word.
              The private dollar is <span className="font-semibold text-ink">KUSD</span>. Use 金庫
              beside the name, never in place of it.
            </p>
          </div>
        </Card>
      </Section>

      <Section id="seal" title="The seal">
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="flex flex-col gap-5">
            <div className="flex flex-wrap items-end gap-6 rounded-xl bg-paper p-6">
              <Seal size={96} />
              <Seal size={48} />
              <Seal size={24} />
              <Seal size={16} />
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-2">
              <li>Keep clear space of a quarter of the seal's width on every side.</li>
              <li>Smallest size: 16 px on screen, 6 mm in print.</li>
              <li>
                The seal is always vermilion with a cream cut; it reads on light and dark grounds
                alike.
              </li>
            </ul>
          </Card>
          <Card className="flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <img
                src="/brand/kinko-lockup-on-light.png"
                alt="The Kinko seal beside the wordmark Kinko 金庫 in dark ink"
                className="w-full max-w-sm rounded-xl bg-[#f7f3ec] p-4"
              />
              <img
                src="/brand/kinko-lockup-on-dark.png"
                alt="The Kinko seal beside the wordmark Kinko 金庫 in light ink"
                className="w-full max-w-sm rounded-xl bg-[#121115] p-4"
              />
            </div>
            <p className="text-sm leading-relaxed text-ink-2">
              Do not recolour, outline, rotate or stretch the seal, set it on a photograph, or
              rebuild the wordmark in another face. Use the files below.
            </p>
          </Card>
        </div>
      </Section>

      <Section id="colour" title="Colour" aside={<Badge>Light value · dark value</Badge>}>
        <p className="mb-5 max-w-2xl text-base leading-relaxed text-ink-2">
          Warm paper, black ink and one vermilion. Vermilion marks the brand and the single most
          important action on a screen; green, amber and red only ever report a state. The dark
          theme, sumi, redefines the same names, so a colour is chosen by its role, never per theme.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COLORS.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </ul>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[34rem] text-sm">
            <caption className="px-5 pt-4 text-left text-sm text-ink-2">
              Contrast of the pairs the app uses, computed from the values above (WCAG AA asks 4.5
              for body text).
            </caption>
            <thead>
              <tr className="border-b border-line text-left text-ink">
                <th scope="col" className="px-5 py-3 font-semibold">
                  Use
                </th>
                <th scope="col" className="px-5 py-3 font-semibold">
                  Text on ground
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Light
                </th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">
                  Dark
                </th>
              </tr>
            </thead>
            <tbody>
              {PAIRS.map((p) => (
                <tr key={p.role} className="border-b border-line last:border-0">
                  <td className="px-5 py-3 text-ink-2">{p.role}</td>
                  <td className="px-5 py-3 font-mono text-xs text-ink-2">
                    {p.text} on {p.ground}
                  </td>
                  <td className="tabular px-5 py-3 text-right text-ink">
                    {contrast(hexOf(p.text, "light"), hexOf(p.ground, "light"))} : 1
                  </td>
                  <td className="tabular px-5 py-3 text-right text-ink">
                    {contrast(hexOf(p.text, "dark"), hexOf(p.ground, "dark"))} : 1
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="type" title="Type">
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
              Display · Shippori Mincho
            </p>
            <p className="font-display text-4xl leading-tight text-ink">
              Private dollars, counted in public.
            </p>
            <p className="text-sm leading-relaxed text-ink-2">
              Headlines and large figures. A Mincho serif, set in 500 to 700, never below 20 px.
            </p>
          </Card>
          <Card className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
              Interface · Inter
            </p>
            <p className="tabular text-3xl font-semibold text-ink">Pay $12.50 privately</p>
            <p className="text-sm leading-relaxed text-ink-2">
              Everything people read and press. Money uses tabular figures, so amounts line up in a
              column.
            </p>
          </Card>
          <Card className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
              Data · JetBrains Mono
            </p>
            <p className="font-mono text-xl text-ink">4b1d82f3…54459c</p>
            <p className="text-sm leading-relaxed text-ink-2">
              Addresses, hashes and code. A shortened hash always comes with a way to copy the whole
              value.
            </p>
          </Card>
        </div>
      </Section>

      <Section id="voice" title="Voice">
        <p className="mb-5 max-w-2xl text-base leading-relaxed text-ink-2">
          Kinko asks people to trust it with money, so it never claims more than the contracts
          enforce. Plain words, exact numbers, and the limits said in the same breath as the
          features.
        </p>
        <ul className="grid gap-4 md:grid-cols-2">
          {VOICE.map((v) => (
            <li key={v.rule}>
              <Card className="flex h-full flex-col gap-3">
                <p className="font-display text-lg text-ink">{v.rule}</p>
                <p className="text-sm leading-relaxed text-ink-2">
                  <span className="font-semibold text-ok">Write </span>
                  {v.write}
                </p>
                <p className="text-sm leading-relaxed text-ink-3">
                  <span className="font-semibold text-bad">Avoid </span>
                  <span className="line-through decoration-ink-3/60">{v.avoid}</span>
                </p>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-2">
          The words the product uses are defined in the{" "}
          <Link className="font-medium text-shu-ink hover:underline" to="/docs#words">
            docs glossary
          </Link>
          .
        </p>
      </Section>

      <Section id="files" title="Files">
        <ul className="grid gap-3 sm:grid-cols-2">
          {DOWNLOADS.map((d) => (
            <li key={d.file}>
              <a
                href={`/brand/${d.file}`}
                download
                className="flex min-h-11 items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition hover:border-line-strong hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-shu"
              >
                <span>
                  <span className="block text-sm font-semibold text-ink">{d.label}</span>
                  <span className="block font-mono text-xs text-ink-3">
                    {d.file} · {d.detail}
                  </span>
                </span>
                <Download aria-hidden className="h-5 w-5 text-shu-ink" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-2">
          The seal, the wordmark and this kit are part of Kinko's source under Apache-2.0. The
          typefaces are open fonts under the SIL Open Font License.
        </p>
      </Section>
    </div>
  );
}
