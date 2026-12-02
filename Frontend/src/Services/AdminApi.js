import axios from "axios";

function getAdminConfig() {
    return {
        headers: {
            Authorization: `Bearer ${sessionStorage.getItem("adminToken")}`
        }
    };
}

export function adminLoginAxiosFunction(data) {
    console.log("adminLoginAxiosFunction called", data);
    return axios.post("http://localhost:3000/admin/login", data);
}

export function getAdminStatsAxiosFunction() {
    console.log("getAdminStatsAxiosFunction called");
    return axios.get("http://localhost:3000/admin/stats", getAdminConfig());
}

// ================= FEEDBACK FUNCTIONS =================

export function getAllFeedbacksAxiosFunction() {
    console.log("getAllFeedbacksAxiosFunction called");
    return axios.get("http://localhost:3000/admin/feedbacks", getAdminConfig());
}

// ================= DISPUTE FUNCTIONS =================

export function getAllDisputesAxiosFunction() {
    console.log("getAllDisputesAxiosFunction called");
    return axios.get("http://localhost:3000/admin/disputes", getAdminConfig());
}

export function updateDisputeAxiosFunction(disputeId, data) {
    console.log("updateDisputeAxiosFunction called", disputeId, data);
    return axios.put(`http://localhost:3000/admin/dispute/update/${disputeId}`, data, getAdminConfig());
}

// ================= USER FUNCTIONS =================

export function getAllUsersAxiosFunction() {
    console.log("getAllUsersAxiosFunction called");
    return axios.get("http://localhost:3000/admin/users", getAdminConfig());
}

export function deleteUserAxiosFunction(role, userId) {
    console.log("deleteUserAxiosFunction called", role, userId);
    return axios.delete(`http://localhost:3000/admin/delete-user/${role}/${userId}`, getAdminConfig());
}
