type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-navy md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-body md:text-lg">{description}</p>
    </div>
  );
}
