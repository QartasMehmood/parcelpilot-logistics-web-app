import { Link } from "react-router-dom";
import { ArrowLeft, Map } from "lucide-react";
import { Brand } from "../components/ui/Brand.jsx";

export default function NotFound(){return <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center"><div className="absolute left-5 top-5 sm:left-10 sm:top-8"><Brand/></div><span className="grid h-16 w-16 place-items-center rounded-3xl bg-[#edf4ee] text-forest"><Map size={27}/></span><p className="mt-6 text-xs font-extrabold uppercase tracking-[.2em] text-forest">Wrong turn</p><h1 className="mt-2 font-display text-5xl font-extrabold tracking-[-.06em]">404</h1><p className="mt-2 text-sm text-muted">This page isn’t on our route map.</p><Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-xs font-extrabold text-white"><ArrowLeft size={15}/>Back to home</Link></main>}
