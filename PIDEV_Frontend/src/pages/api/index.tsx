const BASE_URL = 'http://localhost:3001'; 


export const getUserProfile = async (username: string) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/profiles/${username}`);
      
      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        console.error('Error fetching user profile:', response.statusText);
        throw new Error('Error fetching user profile');
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      throw new Error('Error fetching user profile');
    }
  };

export const sendEmail = async (email: string) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
  
      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        console.error('Error sending email:', response.statusText);
        throw new Error('Error sending email');
      }
    } catch (error) {
      console.error('Error sending email:', error);
      throw new Error('Error sending email');
    }
  }
export const resetPassword = async (newPassword: string) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/reset-passwords/:_id/:token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ newPassword }),
      });
  
      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        console.error('Error resetting password: 1', response.statusText);
        throw new Error('Error resetting password');
      }
    } catch (error) {
      console.error('Error resetting password: 2', error);
      throw new Error('Error resetting password');
    }
  }