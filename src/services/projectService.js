
import axios from 'axios';

export const PROJECT_API_BASE_URL = 'http://localhost:8084/api/projects';

export const addProject = async (project) => {
    try {
        const response = await axios.post(`${PROJECT_API_BASE_URL}`, project);
        return response.data;
    } catch (error) {
        console.error('Error adding project:', error);
        throw error;
    }
}

export const getProjectsByOwner = async (ownerId) => {
    try {
        const response = await axios.get(`${PROJECT_API_BASE_URL}/owner/${ownerId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching projects by owner:', error);
        throw error;
    }
}