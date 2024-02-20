// api/index.js

import * as JSON from "stylis";
import error from "eslint-plugin-react/lib/util/error";

export const registerUser = async (userData) => {
    try {
      const response = await fetch('http://localhost:3001/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
  
      if (!response.ok) {
        throw new Error('Registration failed');
      }
  
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error('Registration failed');
    }
  };

export const loginUser = async (userData) => {
    try {
        if (!userData || typeof userData !== 'object' || !userData.hasOwnProperty('length')) {
            throw new Error('Invalid user data provided');
        }

        const response = await fetch('http://localhost:3001/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        console.log('Response status:', response.status);

        if (!response.ok) {
            const data = await response.json();
            console.error('Error response:', data);
            throw new Error(data.error || 'Login failed');
        }

        const data = await response.json();
        console.log('Login successful. Token:', data.token);
        return data.token;
    } catch (error) {
        console.error('An error occurred during login:', error.message);
        throw error; // Re-throw the error for the caller to handle
    }
};