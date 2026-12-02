import axios from "axios";

function getFreelancerConfig() {
    return {
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("freelancerToken")}`
        }
    };
}

export async function freelancerRegisterAxiosFunction(data) {
    console.log("freelancerRegisterAxiosFunction called", data);
    return await axios.post("http://localhost:3000/freelancer/register", data);
}

export async function freelancerLoginAxiosFunction(data) {
    console.log("freelancerLoginAxiosFunction called", data);
    return await axios.post("http://localhost:3000/freelancer/login", data);
}

export async function getFreelancerProfileAxiosFunction(freelancerId) {
    console.log("getFreelancerProfileAxiosFunction called", freelancerId);
    return await axios.get(`http://localhost:3000/freelancer/${freelancerId}`, getFreelancerConfig());
}

export async function getFreelancerContractsAxiosFunction(freelancerId) {
    console.log("getFreelancerContractsAxiosFunction called", freelancerId);
    return await axios.get(`http://localhost:3000/freelancer/contracts/${freelancerId}`, getFreelancerConfig());
}

export async function addContractAxiosFunction(data) {
    console.log("addContractAxiosFunction called", data);
    return await axios.post("http://localhost:3000/freelancer/contract", data, getFreelancerConfig());
}

export async function updateContractAxiosFunction(contractId, data) {
    console.log("updateContractAxiosFunction called", contractId, data);
    return await axios.put(`http://localhost:3000/freelancer/contract/${contractId}`, data, getFreelancerConfig());
}

export async function deleteFreelancerProfileAxiosFunction(freelancerId) {
    console.log("deleteFreelancerProfileAxiosFunction called", freelancerId);
    return await axios.delete(`http://localhost:3000/freelancer/delete/${freelancerId}`, getFreelancerConfig());
}

export async function requestWithdrawalAxiosFunction(data) {
    console.log("requestWithdrawalAxiosFunction called", data);
    return await axios.post("http://localhost:3000/freelancer/withdrawal", data, getFreelancerConfig());
}

export async function updateFreelancerProfileAxiosFunction(freelancerId, payload) {
    console.log("updateFreelancerProfileAxiosFunction called", freelancerId);
    return await axios.put(`http://localhost:3000/freelancer/update/${freelancerId}`, payload, getFreelancerConfig());
}

export async function submitWorkAxiosFunction(data) {
    console.log("submitWorkAxiosFunction called", data);
    return await axios.post("http://localhost:3000/freelancer/submit-work", data, getFreelancerConfig());
}
