import { createContext, useContext, useEffect, useReducer } from "react";
import { makeTimeline, generateTrackingId } from "../utils/tracking.js";
import { readStorage, writeStorage } from "../utils/storage.js";

const ShipmentContext = createContext(null);
const seed = [
  { id: "PP-K7M4Q2", ownerEmail: "customer@parcelpilot.demo", sender: "Jamie Carter", senderEmail: "customer@parcelpilot.demo", senderPhone: "••• ••• 4821", receiver: "Noah Bennett", from: "Brooklyn, NY", to: "Manhattan, NY", weight: 1.2, category: "Parcel", speed: "Express", price: 15.76, status: "In Transit", createdAt: "2026-11-13T09:10:00.000Z", eta: "Today, 4:30 PM", description: "Handmade order · please keep upright", timeline: makeTimeline("In Transit", "Arrived at the Manhattan sorting hub.") },
  { id: "PP-H3D8N1", ownerEmail: "customer@parcelpilot.demo", sender: "Jamie Carter", senderEmail: "customer@parcelpilot.demo", senderPhone: "••• ••• 4821", receiver: "Mia Thompson", from: "Brooklyn, NY", to: "Queens, NY", weight: 0.6, category: "Document", speed: "Standard", price: 4.68, status: "Delivered", createdAt: "2026-11-11T14:20:00.000Z", eta: "Delivered yesterday", description: "Signed paperwork", timeline: makeTimeline("Delivered", "Handed to recipient at the front desk.") },
  { id: "PP-W2X9B5", ownerEmail: "customer@parcelpilot.demo", sender: "Jamie Carter", senderEmail: "customer@parcelpilot.demo", senderPhone: "••• ••• 4821", receiver: "Lena Brooks", from: "Brooklyn, NY", to: "Bronx, NY", weight: 2.4, category: "Fragile", speed: "Standard", price: 12.42, status: "Pending", createdAt: "2026-11-15T10:45:00.000Z", eta: "Pickup scheduled · 2:00 PM", description: "Ceramic sample set", timeline: makeTimeline("Pending", "Pickup scheduled for this afternoon.") },
];
const initialState = { shipments: readStorage("pp-shipments", seed), filterStatus: "All", searchQuery: "", isLoading: false };

function shipmentReducer(state, action) {
  switch (action.type) {
    case "SET_SHIPMENTS": return { ...state, shipments: action.shipments };
    case "ADD_SHIPMENT": return { ...state, shipments: [action.shipment, ...state.shipments] };
    case "UPDATE_STATUS": return { ...state, shipments: state.shipments.map((s) => s.id === action.id ? { ...s, status: action.status, timeline: [...s.timeline, { status: action.status, note: action.note || `Shipment status updated to ${action.status}.`, time: new Date().toISOString() }] } : s) };
    case "CANCEL_SHIPMENT": return { ...state, shipments: state.shipments.map((s) => s.id === action.id && s.status === "Pending" ? { ...s, status: "Cancelled", timeline: [...s.timeline, { status: "Cancelled", note: "Cancelled by the sender.", time: new Date().toISOString() }] } : s) };
    case "DELETE_SHIPMENT": return { ...state, shipments: state.shipments.filter((s) => s.id !== action.id) };
    case "SET_FILTER": return { ...state, filterStatus: action.status };
    case "SET_SEARCH": return { ...state, searchQuery: action.query };
    default: return state;
  }
}

export function ShipmentProvider({ children }) {
  const [state, dispatch] = useReducer(shipmentReducer, initialState);
  useEffect(() => writeStorage("pp-shipments", state.shipments), [state.shipments]);
  function addShipment(values, user) {
    const shipment = { ...values, id: generateTrackingId(), ownerEmail: user.email, sender: user.name, senderEmail: user.email, status: "Pending", createdAt: new Date().toISOString(), eta: values.speed === "Express" ? "Today · by 8:00 PM" : "Tomorrow · by 6:00 PM", timeline: makeTimeline("Pending") };
    dispatch({ type: "ADD_SHIPMENT", shipment });
    return shipment;
  }
  return <ShipmentContext.Provider value={{ ...state, dispatch, addShipment }}>{children}</ShipmentContext.Provider>;
}

export function useShipments() {
  const context = useContext(ShipmentContext);
  if (!context) throw new Error("useShipments must be used inside ShipmentProvider");
  return context;
}
