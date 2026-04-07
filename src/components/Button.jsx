const styles = {
  primary:
    "border-transparent bg-slate-950 text-white shadow-lift hover:bg-slate-800 focus-visible:ring-slate-950/20",
  secondary:
    "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-300",
  ghost:
    "border-transparent bg-transparent text-slate-600 hover:bg-slate-100 focus-visible:ring-slate-200",
  danger:
    "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 focus-visible:ring-rose-200"
};

const sizes = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-5 py-3 text-sm"
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  disabled,
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${sizes[size]} ${styles[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </Component>
  );
}
