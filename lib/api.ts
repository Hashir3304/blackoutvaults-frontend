import axios from "axios";

/* ===========================================================
   ⚙️ API WRAPPER — CONNECT FRONTEND → FASTAPI BACKEND
   =========================================================== */

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE,
  headers: { "Content-Type": "application/json" },
});

// === SCAN ENDPOINT ===
export const runPrivacyScan = async (email: string) => {
  const res = await API.post("/scan", { email });
  return res.data;
};

// === FETCH REPORT ===
export const getUserReports = async (uid: string) => {
  const res = await API.get(`/reports/${uid}`);
  return res.data;
};

// === STRIPE BILLING ===
export const createCheckoutSession = async (priceId: string) => {
  const res = await API.post("/create-checkout-session", { priceId });
  return res.data;
};

// === VERIFY PAYMENT ===
export const verifyPayment = async (sessionId: string) => {
  const res = await API.get(`/verify-payment/${sessionId}`);
  return res.data;
};

// === DELETE ACCOUNT ===
export const deleteAccount = async (uid: string) => {
  const res = await API.delete(`/users/${uid}`);
  return res.data;
};

// === FETCH PRIVACY SCORE ===
export const getPrivacyScore = async (uid: string) => {
  const res = await API.get(`/score/${uid}`);
  return res.data;
};

export default API;
