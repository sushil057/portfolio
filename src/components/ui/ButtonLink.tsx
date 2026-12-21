import { Link } from "react-router-dom";

type ButtonLinkProps = {
  to: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export function ButtonLink({ to, children, variant = "primary" }: ButtonLinkProps) {
  const styles =
    variant === "primary"
      ? "border-accent bg-accent text-white hover:bg-accent-dark"
      : "border-line bg-transparent text-ink hover:bg-surface";

  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-sm border px-5 py-3 text-sm font-medium transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}
