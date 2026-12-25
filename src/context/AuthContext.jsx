import { createContext, useContext, useEffect, useReducer } from "react";
import { readStorage, writeStorage } from "../utils/storage.js";

const AuthContext = createContext(null);
const initialState = { user: readStorage("pp-user", null), isLoading: false, error: "" };

function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN_START": return { ...state, isLoading: true, error: "" };
    case "LOGIN_SUCCESS": return { user: action.user, isLoading: false, error: "" };
    case "LOGIN_FAILURE": return { ...state, isLoading: false, error: action.error };
    case "LOGOUT": return { user: null, isLoading: false, error: "" };
    default: return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  useEffect(() => writeStorage("pp-user", state.user), [state.user]);

  function login(email, password) {
    dispatch({ type: "LOGIN_START" });
    const normalized = email.trim().toLowerCase();
    const admin = normalized === "admin@parcelpilot.demo" && password === "pilotadmin";
    const customer = normalized === "customer@parcelpilot.demo" && password === "pilot123";
    const registered = readStorage("pp-accounts", []).find((a) => a.email === normalized && a.password === password);
    const account = admin ? { name: "Avery Morgan", email: normalized, role: "admin" }
      : customer ? { name: "Jamie Carter", email: normalized, role: "customer" }
      : registered ? { name: registered.name, email: normalized, role: "customer" } : null;
    if (!account) {
      const error = "That email and password do not match a demo or registered account.";
      dispatch({ type: "LOGIN_FAILURE", error });
      return { ok: false, error };
    }
    dispatch({ type: "LOGIN_SUCCESS", user: account });
    return { ok: true, user: account };
  }

  function register(name, email, password) {
    const normalized = email.trim().toLowerCase();
    const accounts = readStorage("pp-accounts", []);
    if (accounts.some((a) => a.email === normalized) || normalized.endsWith("@parcelpilot.demo")) {
      return { ok: false, error: "An account already exists with that email." };
    }
    const user = { name: name.trim(), email: normalized, role: "customer" };
    writeStorage("pp-accounts", [...accounts, { ...user, password }]);
    dispatch({ type: "LOGIN_SUCCESS", user });
    return { ok: true, user };
  }

  function logout() { dispatch({ type: "LOGOUT" }); }
  return <AuthContext.Provider value={{ ...state, isAuthenticated: Boolean(state.user), login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
