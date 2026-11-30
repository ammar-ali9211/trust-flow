import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

// CSS - wahi template, koi change nahi
import "./LandingPage/LandingStyle.css";
import "./FreelancerForm/FreelancerStyle.css";
import "./ClientForm/ClientStyle.css";
import "./AdminForm/AdminStyle.css";
import "./SupportHelpCenter/SupportStyle.css";

// Layout
import Header from "./LandingPage/Header";
import Footer from "./LandingPage/Footer";

// Landing Page
import HeroSection from "./LandingPage/HeroSection";
import HowItsWork from "./LandingPage/HowItsWork";
import Features from "./LandingPage/Features";

// Freelancer
import FreelancerLoginRegister from "./FreelancerForm/FreelancerLoginRegister";
import FreelancerSignIn from "./FreelancerForm/FreelancerSignIn";
import FreelancerDashboard from "./FreelancerForm/FreelancerDashboard";
import ContractBuilder from "./FreelancerForm/ContractBuilder";
import ContractRevision from "./FreelancerForm/ContractRevision";
import WorkSubmission from "./FreelancerForm/WorkSubmission";
import PayoutWithdrawalRequest from "./FreelancerForm/PayoutWithdrawalRequest";
import UpdateFreelancerProfile from "./FreelancerForm/UpdateFreelancerProfile";
import DeleteFreelancerProfile from "./FreelancerForm/DeleteFreelancerProfile";

// Client
import ClientLoginRegister from "./ClientForm/ClientLoginRegister";
import ClientSignIn from "./ClientForm/ClientSignIn";
import ClientDashboard from "./ClientForm/ClientDashboard";
import EscrowDeposit from "./ClientForm/EscrowDeposit";
import RefundRequest from "./ClientForm/RefundRequest";
import RevisionRequest from "./ClientForm/RevisionRequest";
import WorkApprovalFeedback from "./ClientForm/WorkApprovalFeedback";
import UpdateClientProfile from "./ClientForm/UpdateClientProfile";
import DeleteClientProfile from "./ClientForm/DeleteClientProfile";

// Admin
import AdminLogin from "./AdminForm/AdminLogin";
import AdminDashboard from "./AdminForm/AdminDashboard";
import AdminDisputeResolution from "./AdminForm/AdminDisputeResolution";
import DisputeEvidenceUpdate from "./AdminForm/DisputeEvidenceUpdate";
import AdminDeleteUser from "./AdminForm/AdminDeleteUser";

// Support
import SupportTicket from "./SupportHelpCenter/SupportTicket";

// Route guard - Bistro ke RoutesProtection jaisa
import ProtectedRoute from "./RoutesProtection/ProtectedRoute";

// -------------------------
// Layout - sirf Header + Outlet + Footer
// Pehle yahan AdminDashboard aur FreelancerDashboard har page par
// render ho rahe thay, wo hata diye.
// -------------------------

function Layout() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

// -------------------------
// Router
// -------------------------

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      // Home
      { index: true, element: <HeroSection /> },

      // Landing pages
      { path: "features", element: <Features /> },
      { path: "howitswork", element: <HowItsWork /> },
      { path: "escrowdeal", element: <ProtectedRoute role="client"><EscrowDeposit /></ProtectedRoute> },

      // Freelancer / Seller
      { path: "freelancers", element: <FreelancerLoginRegister /> },
      { path: "freelancers/sign-in", element: <FreelancerSignIn /> },
      { path: "freelancers/dashboard", element: <ProtectedRoute role="freelancer"><FreelancerDashboard /></ProtectedRoute> },
      { path: "freelancers/contract-builder", element: <ProtectedRoute role="freelancer"><ContractBuilder /></ProtectedRoute> },
      { path: "freelancers/contract-revision", element: <ProtectedRoute role="freelancer"><ContractRevision /></ProtectedRoute> },
      { path: "freelancers/work-submission", element: <ProtectedRoute role="freelancer"><WorkSubmission /></ProtectedRoute> },
      { path: "freelancers/payout-withdrawal", element: <ProtectedRoute role="freelancer"><PayoutWithdrawalRequest /></ProtectedRoute> },
      { path: "freelancers/update-profile", element: <ProtectedRoute role="freelancer"><UpdateFreelancerProfile /></ProtectedRoute> },
      { path: "freelancers/delete-profile", element: <ProtectedRoute role="freelancer"><DeleteFreelancerProfile /></ProtectedRoute> },

      // Client
      { path: "client", element: <ClientLoginRegister /> },
      { path: "client/sign-in", element: <ClientSignIn /> },
      { path: "client/dashboard", element: <ProtectedRoute role="client"><ClientDashboard /></ProtectedRoute> },
      { path: "client/escrow-deposit", element: <ProtectedRoute role="client"><EscrowDeposit /></ProtectedRoute> },
      { path: "client/refund-request", element: <ProtectedRoute role="client"><RefundRequest /></ProtectedRoute> },
      { path: "client/revision-request", element: <ProtectedRoute role="client"><RevisionRequest /></ProtectedRoute> },
      { path: "client/work-approval", element: <ProtectedRoute role="client"><WorkApprovalFeedback /></ProtectedRoute> },
      { path: "client/update-profile", element: <ProtectedRoute role="client"><UpdateClientProfile /></ProtectedRoute> },
      { path: "client/delete-profile", element: <ProtectedRoute role="client"><DeleteClientProfile /></ProtectedRoute> },

      // Admin - sirf direct /admin URL se, main page par is ka button/link nahi hai
      // Admin ka register route kahin nahi hai
      { path: "admin", element: <AdminLogin /> },
      { path: "admin/dashboard", element: <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute> },
      { path: "admin/dispute-resolution", element: <ProtectedRoute role="admin"><AdminDisputeResolution /></ProtectedRoute> },
      { path: "admin/dispute-evidence", element: <ProtectedRoute role="admin"><DisputeEvidenceUpdate /></ProtectedRoute> },
      { path: "admin/delete-user", element: <ProtectedRoute role="admin"><AdminDeleteUser /></ProtectedRoute> },

      // Support
      { path: "support", element: <SupportTicket /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
