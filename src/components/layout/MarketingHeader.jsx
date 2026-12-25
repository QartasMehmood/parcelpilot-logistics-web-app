import { Link } from "react-router-dom";
import { Brand, Button } from "../ui/Brand.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function MarketingHeader() {
  const { user } = useAuth();
  return <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
    <Brand />
    <nav className="hidden items-center gap-8 text-sm font-semibold text-muted md:flex">
      <a href="/#how-it-works" className="transition hover:text-ink">How it works</a>
      <a href="/#why-parcelpilot" className="transition hover:text-ink">Why ParcelPilot</a>
      <Link to="/track" className="transition hover:text-ink">Track a parcel</Link>
    </nav>
    {user ? <Button to={user.role === "admin" ? "/admin" : "/dashboard"}>Open workspace</Button> : <div className="flex items-center gap-2"><Link to="/login" className="hidden px-3 py-2 text-sm font-bold sm:block">Log in</Link><Button to="/register" variant="dark" className="px-4 py-2.5">Get started</Button></div>}
  </header>;
}
