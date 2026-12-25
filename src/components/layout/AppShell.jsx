import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Activity, ArrowUpRight, Box, CircleHelp, LayoutDashboard, LogOut, Menu, PackagePlus, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { Brand } from "../ui/Brand.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function AppShell({ admin = false }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const customerLinks = [{ to: "/dashboard", label: "Overview", icon: LayoutDashboard, end: true }, { to: "/dashboard/new", label: "Book a delivery", icon: PackagePlus }, { to: "/track", label: "Track a parcel", icon: Activity }];
  const adminLinks = [{ to: "/admin", label: "Dispatch board", icon: LayoutDashboard, end: true }, { to: "/track", label: "Public tracking", icon: Activity }];
  const links = admin ? adminLinks : customerLinks;
  function signOut() { logout(); navigate("/"); }

  return <div className="min-h-screen bg-paper lg:flex">
    {open && <button aria-label="Close navigation" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-ink/40 lg:hidden" />}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-line bg-white px-5 py-6 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex items-center justify-between px-1"><Brand /><button onClick={() => setOpen(false)} className="rounded-lg p-2 text-muted lg:hidden"><X size={20} /></button></div>
      <div className="mt-10 px-2 text-[10px] font-extrabold uppercase tracking-[.19em] text-[#a0aaa3]">Workspace</div>
      <nav className="mt-3 space-y-1">{links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} end={end} to={to} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-bold transition ${isActive ? "bg-[#edf4ee] text-forest" : "text-muted hover:bg-paper hover:text-ink"}`}><Icon size={18} />{label}{label === "Book a delivery" && <ArrowUpRight className="ml-auto" size={15} />}</NavLink>)}</nav>
      <div className="mt-auto rounded-2xl bg-forest p-4 text-white"><div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-lime"><CircleHelp size={18} /></div><p className="font-display text-sm font-extrabold">Need a hand?</p><p className="mt-1 text-xs leading-5 text-white/65">Our local delivery crew is here to help.</p><a href="mailto:hello@parcelpilot.demo" className="mt-3 inline-block text-xs font-bold text-lime">Talk to our team ↗</a></div>
      <div className="mt-4 flex items-center gap-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-[#a0aaa3]"><ShieldCheck size={13} />{admin ? "Operations access" : "Your account"}</div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-line bg-paper/90 px-4 backdrop-blur sm:px-7 lg:px-10">
        <div className="flex items-center gap-3"><button onClick={() => setOpen(true)} className="rounded-lg p-2 text-muted hover:bg-white lg:hidden"><Menu size={20} /></button><div className="hidden text-xs text-muted sm:block">{admin ? "Operations" : "My workspace"}<span className="mx-2 text-[#c1c9c2]">/</span><span className="font-bold text-ink">{admin ? "Dispatch board" : "Deliveries"}</span></div><div className="sm:hidden font-display text-sm font-extrabold">{admin ? "Dispatch board" : "My workspace"}</div></div>
        <div className="flex items-center gap-3"><span className="hidden rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-bold text-muted md:block"><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />Brooklyn service area</span><div className="flex items-center gap-2.5 border-l border-line pl-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#dce9dd] text-xs font-extrabold text-forest">{user?.name?.split(" ").map((n) => n[0]).join("").slice(0,2)}</span><div className="hidden leading-tight sm:block"><p className="text-xs font-bold">{user?.name}</p><p className="mt-1 text-[10px] capitalize text-muted">{user?.role}</p></div><button aria-label="Sign out" title="Sign out" onClick={signOut} className="ml-1 rounded-lg p-2 text-muted hover:bg-white hover:text-ink"><LogOut size={17} /></button></div></div>
      </header>
      <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-7 sm:py-9 lg:px-10"><Outlet /></main>
    </div>
  </div>;
}
