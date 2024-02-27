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
