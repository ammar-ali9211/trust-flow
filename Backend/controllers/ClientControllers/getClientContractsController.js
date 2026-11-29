import Freelancer from "../../models/freelancer.js";

export async function getClientContracts(req, res) {
    try {
        const { clientId } = req.params;

        const freelancers = await Freelancer.find({ "contracts.clientId": clientId });

        const contracts = [];
        freelancers.forEach((freelancer) => {
            freelancer.contracts.forEach((contract) => {
                if (String(contract.clientId) === String(clientId)) {
                    contracts.push({
                        _id: contract._id,
                        freelancerId: freelancer._id,
                        freelancerName: freelancer.name,
                        clientId: contract.clientId,
                        contractTitle: contract.contractTitle,
                        terms: contract.terms,
                        amount: contract.amount,
                        status: contract.status
                    });
                }
            });
        });

        res.status(200).json({
            message: "Client contracts fetched successfully",
            contracts
        });
    } catch (error) {
        console.error("Get client contracts error:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
