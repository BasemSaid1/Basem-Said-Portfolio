export default function SectionHeading({ title, aside, className = "" }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-5 ${className}`}>
      <h2 className="text-[clamp(1.7rem,3.6vw,2.6rem)] font-semibold tracking-[-0.02em]">
        {title}
      </h2>
      {aside}
    </div>
  );
}
