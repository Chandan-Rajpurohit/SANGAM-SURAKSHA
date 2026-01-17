import clsx from "clsx";

export default function Button({ className, variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron/60 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-saffron text-white hover:brightness-95 shadow-soft",
    ghost:
      "bg-white/0 text-navy dark:text-white hover:bg-white/10",
    outline:
      "border border-white/20 text-white hover:bg-white/10",
    danger:
      "bg-red-600 text-white hover:bg-red-700 shadow-soft",
  };
  return <button className={clsx(base, variants[variant], className)} {...props} />;
}
