import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const variants = {
  primary:
    "bg-orange-accent text-near-black hover:bg-near-black hover:text-warm-ivory",
  outline:
    "border border-near-black theme-border text-near-black theme-ink hover:bg-near-black hover:text-warm-ivory",
  dark: "bg-near-black text-warm-ivory hover:bg-orange-accent hover:text-near-black",
  contact: "bg-orange-accent text-near-black hover:bg-soft-peach",
};

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  icon: Icon = ArrowUpRight,
}) {
  const classes = `inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-label text-label-lg transition-colors duration-state-change ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon aria-hidden="true" size={18} strokeWidth={1.8} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
