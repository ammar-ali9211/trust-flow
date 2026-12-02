import { Navigate } from "react-router-dom";

// Route guard — Bistro ke RoutesProtection/ProtectedRoute jaisa.
// Sirf login user hi protected page khol sakta hai. Bina login ke
// user ko us role ke sign-in page par bhej deta hai.
// Token sessionStorage key "trustflow_token" mein hota hai, session
// har role ki alag key mein (trustflow_client / trustflow_freelancer
// / trustflow_admin). Backend routes par asal check pehle se hai —
// ye sirf frontend ka guard hai taake bina login ke form/dashboard
// khulne ki bajaye user seedha sign-in par jaye.
const SESSION_KEYS = {
  client: "trustflow_client",
  freelancer: "trustflow_freelancer",
  admin: "trustflow_admin",
};

const LOGIN_PAGES = {
  client: "/client/sign-in",
  freelancer: "/freelancers/sign-in",
  admin: "/admin",
};

// Token ke andar se role nikalta hai (payload mein id, role, email
// hota hai). Token galat ho ya role na ho to null deta hai.
function getTokenRole(token) {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return payload.role || null;
  } catch (error) {
    return null;
  }
}

function ProtectedRoute({ children, role }) {
  const token = sessionStorage.getItem("trustflow_token");
  const session = role ? sessionStorage.getItem(SESSION_KEYS[role]) : null;
  const tokenRole = token ? getTokenRole(token) : null;

  // Token nahi, token galat ho, session nahi, ya token kisi aur
  // role ka ho (jaise admin ka token lekar client ka form khole)
  // to us role ke login form par bhej do.
  if (!token || !tokenRole || (role && (tokenRole !== role || !session))) {
    return <Navigate to={LOGIN_PAGES[role] || "/"} replace />;
  }

  return children;
}

export default ProtectedRoute;
