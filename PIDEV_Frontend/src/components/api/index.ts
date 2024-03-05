// affichage users
export const getUsers =async()=>{
    try{
      const response =await fetch('http://localhost:3001/dashboard/users',{
        method:'GET',
       
      });
      if(!response.ok){
        throw new Error('Failed to fetch users');
      }

      const data =await response.json();
      return data;
    }catch(error){
      throw new Error('Failed to fetch users');
    }
};

//affichage user details par rapport son id 
export const getUserById=async(userId:string)=>{
  try {
    const response=await fetch(`http://localhost:3001/dashboard/user/${userId}`,{
      method:'GET',
    });
    if (!response.ok){
      throw new Error('Failed to fetch user');
    }
    const data =await response.json();
    return data;
  }catch(error){
    throw new Error('Failed to fetch user');
  }
};

//supprimer user
export const deleteUsersById= async(userId:string)=>{
  try{
    const confirmed=window.confirm("Etes-vous sur de vouloir supprimer cet utilisateur?");
    if(!confirmed){
      return;
    }
    const response =await fetch(`http://localhost:3001/dashboard/users/${userId}`,{
      method:'DELETE',
    });
    if(!response.ok){
      throw new Error('Failed to delete user');
    }
    const data =await response.json();
    return data;
  }catch(error){
    throw new Error('Failed to delete user');
  }
};

// update user role 
export const updateUsersRoleById = async (userId: string, role: string) => {
  try {
    const response = await fetch(`http://localhost:3001/dashboard/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ role }),
    });
    if (!response.ok) {
      throw new Error('Failed to update user role');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error('Failed to update user role');
  }
};

//add user 
export const ajoutUser =async(userData:any)=>{
    try{
      const response = await fetch(`http://localhost:3001/dashboard/adduser`,{
        method:'POST',
        headers:{
          'content-Type':'application/json',
        },
        body:JSON.stringify(userData),
      });
      if(!response.ok){
        throw new Error ('Failed to add user');
      }
      const data =await response.json();
      return data;
    }catch(error){
      throw new Error('Failed to add user');
    }
};


