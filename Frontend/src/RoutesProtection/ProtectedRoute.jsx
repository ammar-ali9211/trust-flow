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

function ProtectedRoute({ children, role }) {
  const token = sessionStorage.getItem("trustflow_token");
  const session = role ? sessionStorage.getItem(SESSION_KEYS[role]) : null;

  if (!token || (role && !session)) {
    return <Navigate to={LOGIN_PAGES[role] || "/"} replace />;
  }

  return children;
}

export default ProtectedRoute;
