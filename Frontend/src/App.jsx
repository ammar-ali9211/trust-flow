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
      { path: "escrowdeal", element: <EscrowDeposit /> },

      // Freelancer / Seller
      { path: "freelancers", element: <FreelancerLoginRegister /> },
      { path: "freelancers/sign-in", element: <FreelancerSignIn /> },
      { path: "freelancers/dashboard", element: <FreelancerDashboard /> },
      { path: "freelancers/contract-builder", element: <ContractBuilder /> },
      { path: "freelancers/contract-revision", element: <ContractRevision /> },
      { path: "freelancers/work-submission", element: <WorkSubmission /> },
      { path: "freelancers/payout-withdrawal", element: <PayoutWithdrawalRequest /> },
      { path: "freelancers/update-profile", element: <UpdateFreelancerProfile /> },
      { path: "freelancers/delete-profile", element: <DeleteFreelancerProfile /> },

      // Client
      { path: "client", element: <ClientLoginRegister /> },
      { path: "client/sign-in", element: <ClientSignIn /> },
      { path: "client/dashboard", element: <ClientDashboard /> },
      { path: "client/escrow-deposit", element: <EscrowDeposit /> },
      { path: "client/refund-request", element: <RefundRequest /> },
      { path: "client/revision-request", element: <RevisionRequest /> },
      { path: "client/work-approval", element: <WorkApprovalFeedback /> },
      { path: "client/update-profile", element: <UpdateClientProfile /> },
      { path: "client/delete-profile", element: <DeleteClientProfile /> },

      // Admin - sirf direct /admin URL se, main page par is ka button/link nahi hai
      // Admin ka register route kahin nahi hai
      { path: "admin", element: <AdminLogin /> },
      { path: "admin/dashboard", element: <AdminDashboard /> },
      { path: "admin/dispute-resolution", element: <AdminDisputeResolution /> },
      { path: "admin/dispute-evidence", element: <DisputeEvidenceUpdate /> },
      { path: "admin/delete-user", element: <AdminDeleteUser /> },

      // Support
      { path: "support", element: <SupportTicket /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
