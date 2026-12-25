import { ArrowUpRight, MapPin, Package, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/pricing.js";
import { StatusBadge } from "./Brand.jsx";

export default function ShipmentTable({ shipments, admin = false, onCancel, onDelete }) {
  if (!shipments.length) return <div className="px-5 py-14 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#edf4ee] text-forest"><Package size={21}/></span><p className="mt-4 text-sm font-extrabold">No deliveries found</p><p className="mt-1 text-xs text-muted">Try changing your search or book a new shipment.</p></div>;
  return <div className="divide-y divide-line">{shipments.map((s)=><div key={s.id} className="grid gap-3 px-4 py-4 transition hover:bg-[#fbfcfa] sm:grid-cols-[1.35fr_1fr_.85fr_.7fr_auto] sm:items-center sm:px-5">
    <div className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf4ee] text-forest"><Package size={17}/></span><div className="min-w-0"><Link to={`/track/${s.id}`} className="inline-flex items-center gap-1 text-xs font-extrabold hover:text-forest">{s.id}<ArrowUpRight size={12}/></Link><p className="mt-1 truncate text-[11px] text-muted">{admin ? `${s.sender} · ${s.senderEmail}` : s.description || `${s.category} · ${s.weight} kg`}</p></div></div>
    <div className="hidden min-w-0 sm:block"><p className="truncate text-xs font-bold">{s.from}</p><p className="my-0.5 text-[10px] text-[#a0aaa3]">to</p><p className="truncate text-xs font-bold">{s.to}</p></div>
    <div className="flex items-center gap-1.5 text-xs font-extrabold sm:block">{admin && <span className="mr-2 text-muted">{s.category}</span>}{formatCurrency(s.price)}<span className="ml-1 text-[10px] font-medium text-muted">{s.speed}</span></div>
    <div><StatusBadge status={s.status}/></div>
    <div className="flex items-center gap-2 sm:justify-end">{!admin && s.status === "Pending" && <button onClick={()=>onCancel?.(s.id)} className="rounded-lg px-2.5 py-2 text-[11px] font-bold text-muted hover:bg-rose-50 hover:text-rose-600">Cancel</button>}{admin && <button onClick={()=>onDelete?.(s.id)} className="rounded-lg px-2.5 py-2 text-[11px] font-bold text-muted hover:bg-rose-50 hover:text-rose-600">Delete</button>}<Link aria-label={`Track ${s.id}`} to={`/track/${s.id}`} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-muted transition hover:border-forest hover:text-forest"><ArrowUpRight size={15}/></Link></div>
  </div>)}</div>;
}
