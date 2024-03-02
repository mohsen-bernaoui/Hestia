const BASE_URL = 'http://localhost:3001'; 


export const getUserProfile = async (username: string) => {
    try {
      const response = await fetch(`${BASE_URL}/user/profiles/${username}`);
      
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
  export const updateUserProfile = async (username: string, updatedData: any) => {
    try {
      const response = await fetch(`${BASE_URL}/user/profile/update/${username}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });
  
      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        console.error('Error updating user profile:', response.statusText);
        throw new Error('Error updating user profile');
      }
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw new Error('Error updating user profile');
    }
  };
export const UpdatePassword = async (userId: string, oldPassword: string, newPassword: string) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/updatePassword`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId, oldPassword, newPassword }),
    });

    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      console.error('Error updating password: 1', response.statusText);
      throw new Error('Error updating password');
    }
  } catch (error) {
    console.error('Error updating password: 2', error);
    throw new Error('Error updating password');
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
export const resetPassword = async (_id: string, token: string, password: string) => {
  try {
    const response = await fetch(`${BASE_URL}/auth/Reset_Passwords_Mail/${_id}/${token}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ password }),
    });

    if (response.ok) {
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        return data;
      } else {
        return { Status: 'Success' };
      }
    } else {
      const errorMessage = await response.text();
      console.error('Error resetting password:', errorMessage);
      throw new Error(`Error resetting password: ${errorMessage}`);
    }
  } catch (error) {
    console.error('Error resetting password:', error);
    if (error instanceof Error) {
        if (error.message === 'Passwords do not match') {
            throw new Error('Passwords do not match');
        } else if (error.message === 'New password must be different from the old password') {
            throw new Error('New password must be different from the old password');
        } else {
            throw new Error(`Error resetting password: ${error.message}`);
        }
    } else {
        throw new Error('Unknown error occurred while resetting password');
    }
}


  
};
  


  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



  export const registerUser = async (userData: any) => {
  try {
    const response = await fetch('http://localhost:3001/user/register', {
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
