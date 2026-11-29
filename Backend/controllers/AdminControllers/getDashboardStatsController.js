import Admin from "../../models/admin.js";
import Client from "../../models/client.js";
import Freelancer from "../../models/freelancer.js";

export async function getDashboardStats(req, res) {
    try {
        const [clients, freelancers, admin] = await Promise.all([
            Client.find(),
            Freelancer.find(),
            Admin.findOne()
        ]);

        const totalClients = clients.length;
        const totalFreelancers = freelancers.length;

        let totalContracts = 0;
        freelancers.forEach((freelancer) => {
            totalContracts += (freelancer.contracts || []).length;
        });

        let totalEscrowAmount = 0;
        clients.forEach((client) => {
            (client.escrowDeposits || []).forEach((deposit) => {
                totalEscrowAmount += deposit.amount || 0;
            });
        });

        const disputes = admin ? admin.disputes || [] : [];
        const openDisputes = disputes.filter((dispute) => dispute.status === "Pending").length;
        const totalFeedbacks = admin ? (admin.feedbacks || []).length : 0;

        res.status(200).json({
            message: "Dashboard stats fetched successfully",
            totalClients,
            totalFreelancers,
            totalUsers: totalClients + totalFreelancers,
            totalContracts,
            totalEscrowAmount,
            openDisputes,
            totalFeedbacks
        });
    } catch (error) {
        console.error("Get dashboard stats error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
