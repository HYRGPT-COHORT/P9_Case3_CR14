import User from '../models/User';

const API_BASE_URL = 'http://localhost:8086/api/user'; 


export const loginUser = async (email, password) => {
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            return { success: false, user: null, userId: null };
        }

        const userData = await response.json();
        const user = new User(
            userData.userId,
            userData.email,
            userData.name,
            userData.password,
            userData.role,
            userData.profile
        );

        return { success: true, user: user, userId: userData.userId, role: userData.role };
    } catch (error) {
        console.error('Login error:', error);
        return { success: false, user: null, userId: null, role: null };
    }
};

export const registerUser = async (email, name, password, role, profile) => {
    try {
        const response = await fetch(`${API_BASE_URL}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, name, password, role, profile }),
        });

        if (!response.ok) {
            // Handle specific error cases
            if (response.status === 409) {
                const errorText = await response.text();
                return { success: false, user: null, message: errorText || 'Email already exists' };
            }
            return { success: false, user: null, message: 'Registration failed' };
        }

        const userData = await response.json();
        return { success: true, user: userData };
    } catch (error) {
        console.error('Registration error:', error);
        return { success: false, user: null, message: 'Network error. Please try again.' };
    }
};

export const getUserById = async (userId) => {
    try {
        const response = await fetch(`${API_BASE_URL}/${userId}`);
        if (!response.ok) return null;
        const userData = await response.json();
        return userData;
    } catch (error) {
        console.error('Error fetching user by ID:', error);
        return null;
    }
};

export const getAllAssignees = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/role/1`);
        if (!response.ok) return [];
        const assignees = await response.json();
        return assignees;
    } catch (error) {
        console.error('Error fetching assignees:', error);
        return [];
    }
};