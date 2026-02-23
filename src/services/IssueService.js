import axios from 'axios'
const ISSUES_BASE_URL = 'http://localhost:8082/api/issues';

export const getAllIssues = async () => {
    try {
        const response = await axios.get(`${ISSUES_BASE_URL}`);
        return response.data;

    } catch (error) {
        console.error('Error fetching issues:', error);
        throw error;
    }
}

export const addIssue = async (issueData) => {
    try
    {
        const response = await axios.post(`${ISSUES_BASE_URL}`, issueData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return { success: true, data: response.data };
    }
    catch (error) {
        console.error('Error adding issue:', error);
        return { success: false, error: error.message };
    }
}

export const getIssuesByProjectId = async (projectId) => {
    try {
        const response = await axios.get(`${ISSUES_BASE_URL}/projects/${projectId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching issues by project ID:', error);
        throw error;
    }
}

export const getIssueById = async (issueId) => {
    try {
        const response = await axios.get(`${ISSUES_BASE_URL}/${issueId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching issue by ID:', error);
        throw error;
    }
}

export const updateIssue = async (issueId, issueData) => {
    try {
        const response = await axios.put(`${ISSUES_BASE_URL}/${issueId}`, issueData, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return { success: true, data: response.data };
    } catch (error) {
        console.error('Error updating issue:', error);
        return { success: false, error: error.message };
    }
}

export const getIssuesByAssignee = async (assigneeId) => {
    try {
        const response = await axios.get(`${ISSUES_BASE_URL}/assignee/${assigneeId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching issues by assignee ID:', error);
        throw error;
    }
}