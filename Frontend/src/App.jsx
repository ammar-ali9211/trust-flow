import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

// CSS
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

// Freelancer
import FreelancerLoginRegister from "./FreelancerForm/FreelancerLoginRegister";
import ContractBuilder from "./FreelancerForm/ContractBuilder";
import ContractRevision from "./FreelancerForm/ContractRevision";
import WorkSubmission from "./FreelancerForm/WorkSubmission";
import PayoutWithdrawalRequest from "./FreelancerForm/PayoutWithdrawalRequest";
import HowItsWork from "./LandingPage/HowItsWork";
import Features from "./LandingPage/Features";
// Client
import ClientLoginRegister from "./ClientForm/ClientLoginRegister";
import EscrowDeposit from "./ClientForm/EscrowDeposit";
import RefundRequest from "./ClientForm/RefundRequest";
import RevisionRequest from "./ClientForm/RevisionRequest";
import WorkApprovalFeedback from "./ClientForm/WorkApprovalFeedback";
import DeleteClientProfile from './ClientForm/DeleteClientProfile'; // Apne folder ke hisab se path check kar lein
import ClientDashboard from './ClientForm/ClientDashboard';

// Admin
import AdminLogin from "./AdminForm/AdminLogin";
import AdminDisputeResolution from "./AdminForm/AdminDisputeResolution";
import DisputeEvidenceUpdate from "./AdminForm/DisputeEvidenceUpdate";
import AdminDashboard from "./AdminForm/AdminDashboard";

// Support
import SupportTicket from "./SupportHelpCenter/SupportTicket";
import FreelancerSignIn from "./FreelancerForm/FreelancerSignIn";
import ClientSignIn from "./ClientForm/ClientSignIn";
import FreelancerDashboard from "./FreelancerForm/FreelancerDashboard";
import UpdateClientProfile from "./ClientForm/UpdateClientProfile";

// -------------------------
// Layout
// -------------------------

function Layout() {
  return (
    <>
    {/* <ContractRevision /> */}
    {/* <PayoutWithdrawalRequest /> */}
    {/* <WorkSubmission /> */}
    {/* <AdminLogin />  */}
    {/* <DisputeEvidenceUpdate /> */}
    {/* <RefundRequest /> */}
    {/* <RevisionRequest /> */}
    {/* <WorkApprovalFeedback /> */}
    <AdminDashboard />
    <FreelancerDashboard />

    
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
    path: "/",element: <Layout />,

    children: [
      // Home
      {index: true,element: <HeroSection />,},

      // Freelancer
      {path: "freelancers",element: <FreelancerLoginRegister />,},
      {path: "freelancers/sign-in",element: <FreelancerSignIn />,},
      {path: "freelancers/dashboard",element: <FreelancerDashboard />,},
      

      {path: "features",element: <Features />,},

      {path: "escrowdeal",element: <EscrowDeposit />,},

      {path: "howitswork",element: <HowItsWork />,},
      {path: "freelancers/contract-builder",element: <ContractBuilder />,},
      {path: "freelancers/contract-revision",element: <ContractRevision />,},
      {path: "freelancers/work-submission",element: <WorkSubmission />,},
      {path: "freelancers/payout-withdrawal",element: <PayoutWithdrawalRequest />,},

      // Client
      {path: "client",element: <ClientLoginRegister />,},
      {path: "client/sign-in",element: <ClientSignIn />,},
      {path: "client/escrow-deposit",element: <EscrowDeposit />,},
      {path: "client/refund-request", element: <RefundRequest />,},
      {path: "client/revision-request",element: <RevisionRequest />,},
      {path: "client/work-approval",element: <WorkApprovalFeedback />,},

      // Admin
      {path: "admin",element: <AdminLogin />,},
      {path: "admin/dispute-resolution",element: <AdminDisputeResolution />,},
      {path: "admin/dispute-evidence",element: <DisputeEvidenceUpdate />,},
      {path: "admin/dashboard",element: <AdminDashboard />,},

      // Support
      {path: "support",element: <SupportTicket />,},

    ],
  },
]);



function App() {
  return <RouterProvider router={router} />;
}

export default App;
