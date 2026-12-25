import { Check, Circle, MapPin } from "lucide-react";
import { SHIPMENT_STATUSES } from "../../utils/tracking.js";

export default function TrackingStepper({ shipment }) {
  const current = shipment.status === "Cancelled" ? -1 : SHIPMENT_STATUSES.indexOf(shipment.status);
  return <div className="relative">{SHIPMENT_STATUSES.map((status,index)=>{
    const done = index <= current;
    const entry = [...(shipment.timeline || [])].reverse().find((item)=>item.status === status);
    return <div key={status} className="relative flex gap-4 pb-7 last:pb-0">
      {index < SHIPMENT_STATUSES.length - 1 && <span className={`absolute left-[15px] top-8 h-[calc(100%-5px)] w-px ${index < current ? "bg-forest" : "bg-line"}`}/>}
      <span className={`relative z-[1] grid h-8 w-8 shrink-0 place-items-center rounded-full border ${done ? "border-forest bg-forest text-white" : "border-line bg-white text-[#b8c0b9]"}`}>{done ? <Check size={15} strokeWidth={3}/> : <Circle size={8} fill="currentColor"/>}</span>
      <div className="min-w-0 flex-1 pt-0.5"><div className="flex flex-wrap items-center justify-between gap-2"><p className={`text-sm font-extrabold ${done ? "text-ink" : "text-muted"}`}>{status}</p>{entry && <span className="text-[10px] font-semibold text-muted">{new Date(entry.time).toLocaleString([], {month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}</span>}</div><p className="mt-1 text-xs leading-5 text-muted">{entry?.note || (index === current + 1 ? "This is the next step in your delivery." : "Coming up next.")}</p></div>
    </div>;
  })}</div>;
}
