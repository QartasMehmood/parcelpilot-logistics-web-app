import { Link } from "react-router-dom";
import { ArrowUpRight, Box } from "lucide-react";

export function Brand({ dark = false }) {
  return <Link to="/" className={`inline-flex items-center gap-2.5 font-display font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-forest"><Box size={19} strokeWidth={2.6} /></span>
    <span className="text-[17px]">parcel<span className={dark ? "text-lime" : "text-forest"}>pilot</span></span>
  </Link>;
}

export function Button({ children, to, variant = "dark", className = "", ...props }) {
  const styles = variant === "lime" ? "bg-lime text-ink hover:bg-[#d6f89b]" : variant === "light" ? "bg-white text-ink border border-line hover:bg-paper" : "bg-forest text-white hover:bg-[#173a2c]";
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`;
  if (to) return <Link className={classes} to={to}>{children}</Link>;
  return <button className={classes} {...props}>{children}</button>;
}

export function StatusBadge({ status }) {
  const styles = { Delivered: "bg-emerald-50 text-emerald-700", "In Transit": "bg-blue-50 text-blue-700", "Out for Delivery": "bg-orange-50 text-orange-700", "Picked Up": "bg-violet-50 text-violet-700", Pending: "bg-amber-50 text-amber-700", Cancelled: "bg-slate-100 text-slate-500" };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${styles[status] || styles.Pending}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>;
}

export function WordmarkArrow() { return <ArrowUpRight size={17} />; }
