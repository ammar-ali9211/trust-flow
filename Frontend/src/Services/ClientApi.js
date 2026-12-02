import axios from "axios";

function getClientConfig() {
    return {
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("clientToken")}`
        }
    };
}

export async function clientRegisterAxiosFunction(data) {
    console.log("clientRegisterAxiosFunction called", data);
    return await axios.post("http://localhost:3000/client/register", data);
}

export async function clientLoginAxiosFunction(data) {
    console.log("clientLoginAxiosFunction called", data);
    return await axios.post("http://localhost:3000/client/login", data);
}

export async function getClientProfileAxiosFunction(clientId) {
    console.log("getClientProfileAxiosFunction called", clientId);
    return await axios.get(`http://localhost:3000/client/${clientId}`, getClientConfig());
}

export async function getClientContractsAxiosFunction(clientId) {
    console.log("getClientContractsAxiosFunction called", clientId);
    return await axios.get(`http://localhost:3000/client/contracts/${clientId}`, getClientConfig());
}

export async function decideContractAxiosFunction(decision, contractId) {
    console.log("decideContractAxiosFunction called", decision, contractId);
    return await axios.post(`http://localhost:3000/client/${decision}-contract`, { contractId }, getClientConfig());
}

export async function deleteClientProfileAxiosFunction(clientId) {
    console.log("deleteClientProfileAxiosFunction called", clientId);
    return await axios.delete(`http://localhost:3000/client/delete/${clientId}`, getClientConfig());
}

export async function addEscrowDepositAxiosFunction(data) {
    console.log("addEscrowDepositAxiosFunction called", data);
    return await axios.post("http://localhost:3000/client/escrow-deposit", data, getClientConfig());
}

export async function requestRefundAxiosFunction(data) {
    console.log("requestRefundAxiosFunction called", data);
    return await axios.post("http://localhost:3000/client/request-refund", data, getClientConfig());
}

export async function requestRevisionAxiosFunction(data) {
    console.log("requestRevisionAxiosFunction called", data);
    return await axios.post("http://localhost:3000/client/request-revision", data, getClientConfig());
}

export async function updateClientProfileAxiosFunction(clientId, payload) {
    console.log("updateClientProfileAxiosFunction called", clientId);
    return await axios.put(`http://localhost:3000/client/update/${clientId}`, payload, getClientConfig());
}

export async function approveWorkAxiosFunction(data) {
    console.log("approveWorkAxiosFunction called", data);
    return await axios.post("http://localhost:3000/client/approve-work", data, getClientConfig());
}

export async function submitClientFeedbackAxiosFunction(data) {
    console.log("submitClientFeedbackAxiosFunction called", data);
    return await axios.post("http://localhost:3000/client/feedback", data, getClientConfig());
}
