import clsx from "clsx";

export default function Card({ className, ...props }) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-black/5 bg-white/80 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5",
        className
      )}
      {...props}
    />
  );
}
