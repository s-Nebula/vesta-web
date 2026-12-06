/**
 * Logotipo de texto, en Space Grotesk. Por defecto «VESTA Security» (la app de
 * control parental); la consultoría lo usa como «NEBULA Auditor» (mark/tail).
 * La primera palabra va en peso fuerte y la segunda más ligera, en lavanda.
 */
export function Wordmark({
  className = "",
  size = "md",
  mark = "VESTA",
  tail = "Security",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  mark?: string;
  tail?: string;
}) {
  const s = { sm: "text-[1.05rem]", md: "text-[1.35rem]", lg: "text-[2rem]" }[size];
  return (
    <span className={`inline-flex items-baseline gap-[0.32em] font-[family-name:var(--font-grotesk)] leading-none ${s} ${className}`}>
      <span className="font-bold tracking-[-0.035em] text-haze">{mark}</span>
      <span className="font-normal tracking-[-0.02em] text-violet-300">{tail}</span>
    </span>
  );
}
