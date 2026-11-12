import { Layers, Smartphone } from "lucide-react";
import { cn } from "@/lib/cn";

/* Small syntax-colour helpers. */
const K = ({ children }: { children: React.ReactNode }) => <span className="text-code-keyword">{children}</span>;
const P = ({ children }: { children: React.ReactNode }) => <span className="text-code-key">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-code-string">{children}</span>;
const X = ({ children }: { children: React.ReactNode }) => <span className="text-code-punct">{children}</span>;

// Every value below is a fact stated elsewhere on the page.
const lines: React.ReactNode[] = [
  <>
    <K>const</K> developer <X>=</X> <X>{"{"}</X>
  </>,
  <>
    {"  "}
    <P>name</P>
    <X>:</X> <S>&quot;Narayana Swami&quot;</S>
    <X>,</X>
  </>,
  <>
    {"  "}
    <P>focus</P>
    <X>:</X> <X>[</X>
    <S>&quot;Android&quot;</S>
    <X>,</X> <S>&quot;Full-Stack&quot;</S>
    <X>],</X>
  </>,
  <>
    {"  "}
    <P>studying</P>
    <X>:</X> <S>&quot;B.Tech CSE · 2028&quot;</S>
    <X>,</X>
  </>,
  <>
    {"  "}
    <P>building</P>
    <X>:</X> <X>[</X>
    <S>&quot;Aveno&quot;</S>
    <X>,</X> <S>&quot;Doxera&quot;</S>
    <X>],</X>
  </>,
  <>
    {"  "}
    <P>basedIn</P>
    <X>:</X> <S>&quot;Andhra Pradesh, India&quot;</S>
    <X>,</X>
  </>,
  <>
    <X>{"};"}</X>
  </>,
  <>&nbsp;</>,
  <>
    <K>export default</K> developer<X>;</X>
  </>,
];

/**
 * Decorative "source file" that restates the hero facts as code.
 * Hidden from assistive tech because the same content is in the text beside it.
 */
export function CodeWindow({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative", className)}>
      {/* Soft light behind the window */}
      <div className="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,var(--glow-violet),transparent)] opacity-70" />

      <div className="glass card-shadow overflow-hidden rounded-2xl">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-fg-soft">
            developer.ts
          </span>
        </div>
        <div className="overflow-x-auto px-2 py-4 font-mono text-[0.8125rem] leading-7 text-fg-soft sm:px-4">
          {lines.map((line, index) => (
            <div
              key={index}
              className="animate-intro flex whitespace-pre"
              style={{ animationDelay: `${420 + index * 60}ms` }}
            >
              <span className="w-8 shrink-0 pr-4 text-right text-fg-muted select-none">{index + 1}</span>
              <span>{line}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating labels for depth */}
      <div
        className="glass card-shadow animate-intro absolute -top-5 right-6 flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs text-fg-soft"
        style={{ animationDelay: "900ms" }}
      >
        <Smartphone className="size-4 text-blue" />
        Android
      </div>
      <div
        className="glass card-shadow animate-intro absolute -bottom-5 left-6 flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-xs text-fg-soft"
        style={{ animationDelay: "1000ms" }}
      >
        <Layers className="size-4 text-violet" />
        Full-Stack
      </div>
    </div>
  );
}
