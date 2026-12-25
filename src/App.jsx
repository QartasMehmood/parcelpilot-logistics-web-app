import { Navigate, Route, Routes } from "react-router-dom";
import { PrivateRoute, PublicRoute } from "./components/routes/RouteGuards.jsx";
import AppShell from "./components/layout/AppShell.jsx";
import Home from "./pages/Home.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreateShipment from "./pages/CreateShipment.jsx";
import TrackPage from "./pages/TrackPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/track" element={<TrackPage />} />
    <Route path="/track/:trackingId" element={<TrackPage />} />
    <Route element={<PublicRoute />}>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
    </Route>
    <Route element={<PrivateRoute />}>
      <Route element={<AppShell />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/new" element={<CreateShipment />} />
      </Route>
    </Route>
    <Route element={<PrivateRoute roles={["admin"]} />}>
      <Route element={<AppShell admin />}><Route path="/admin" element={<AdminPage />} /></Route>
    </Route>
    <Route path="/404" element={<NotFound />} />
    <Route path="*" element={<Navigate to="/404" replace />} />
  </Routes>;
}
