import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="shell py-32">
      <h1 className="text-[clamp(3rem,10vw,6rem)] font-semibold tracking-[-0.04em]">
        404<span className="text-accent">.</span>
      </h1>
      <p className="mt-3 text-sm text-muted">Page not found.</p>
      <Link to="/" className="btn-ghost mt-6">
        Home
      </Link>
    </section>
  );
}
