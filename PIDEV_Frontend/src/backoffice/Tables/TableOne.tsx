//affichages users 
import React ,{ useEffect,useState } from "react";
import { getUsers } from "../api";

import { Link } from "react-router-dom";

import { updateUsersRoleById } from "../api";
import { FaWhatsapp } from "react-icons/fa";
import Pagination from "../pagination/pagination";
import { exportExcel, exportPDF } from '../api';



interface User{
  _id:string;
  username:string;
  email:string;
  role:string;
  birthDate:string;
  status:string;
  image:string;
  gender:string;
  phoneNumber:string;
}

const TableOne = () => {
  
  const [users,setUsers]=useState<User[]>([]);
  const [searchTerm,setSearchTerm]= useState("");
  
  const [editingUserId,setEditingUserId]=useState<string | null>(null);
  const [newUserRole,setNewUserRole]= useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 4 ;
  
  const filteredUsers=users.filter((user)=>
    Object.values(user).some((value)=>
    typeof value =='string' && value.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);



  useEffect(()=>{
    const fetchData=async()=>{
      try{
        const data =await getUsers();
        setUsers(data);
      }catch(error){
        console.error(error);
      }
    };
    fetchData();
  },[]);
  
  const handleUpdateRole = (userId: string, role: string) => {
    setEditingUserId(userId);
    setNewUserRole(role);
  };
  
  //fonction pour mettre a jour le role d'un utilisateur
  const updateUserRole = async () => {
    try {
      // Envoyer la demande de mise à jour au backend
      await updateUsersRoleById(editingUserId!, newUserRole);
      
      // Mettre à jour localement l'utilisateur dans la liste
      const updatedUsers = users.map((u) =>
        u._id === editingUserId ? { ...u, role: newUserRole } : u
      );
      setUsers(updatedUsers);
      setEditingUserId(null);
    } catch (error) {
      console.error('Failed to update user role:', error);
      alert('Echec de la mise à jour du rôle de l\'utilisateur');
    }
  };

  //exportation data 
    const [showModal, setShowModal] = useState(false);

    const handleExport = (format:any) => {
      setShowModal(false);
      if (format === 'pdf') {
        exportPDF();
      } else {
        exportExcel();
      }
    };
  
  
  

  return (
    <div className="rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">
        Table Of Users
      </h4>
      <div className="flex items-center mb-4">
        {/* barre de recherche  */}
     <input
      type="text"
      value={searchTerm}
      onChange={(e)=>setSearchTerm(e.target.value)}
      placeholder="Search users..."
      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-500 focus:border-blue-500 w-full"
    />
     </div>
     {/* button ajout */}
     <div className="flex justify-between">
      <Link to="/tables/AddUser">
        <button type="button" className="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">+ Add</button>
      </Link>
      {/* export button */}
      <button className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-green-400 to-blue-600 group-hover:from-green-400 group-hover:to-blue-600 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800"
      onClick={() => setShowModal(true)}
      >
        <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-opacity-0 flex items-center">
          <svg className="w-6 h-6 text-gray-800 dark:text-white mr-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 18">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 1v11m0 0 4-4m-4 4L4 8m11 4v3a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-3"/>
          </svg>
          Download
        </span>
      </button>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Choose export format:</h2>
            <div className="flex gap-4">
              <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                onClick={() => handleExport('pdf')}
              >
                PDF
              </button>
              <button
                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                onClick={() => handleExport('excel')}
              >
                Excel
              </button>
              <button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>



     

     
      <div className="flex flex-col">
        <div className="grid grid-cols-3 rounded-sm bg-gray-2 dark:bg-meta-4 sm:grid-cols-5">
          <div className="p-2.5 xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
              Users
            </h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
              Email
            </h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
              Role
            </h5>
          </div>
          <div className="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
            phoneNumber
            </h5>
          </div>
          <div className="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
              Status
            </h5>
          </div>
        </div>

      
        {currentUsers.map((user, key) => (
          <div
            className={`grid grid-cols-3 sm:grid-cols-5 ${
              key === users.length - 1
                ? ''
                : 'border-b border-stroke dark:border-strokedark'
            }`}
            key={key}
          >
            <div className="flex items-center gap-3 p-2.5 xl:p-5">
            <div className="h-12.5 w-15 rounded-md">
              {user.image ? (
                   <img src={`http://127.0.0.1:5500/PIDEV_Backend/uploads/${user.image}`} alt="User" />
              ):(
                <img src={user.gender=='female'?'http://127.0.0.1:5500/PIDEV_Backend/uploads/unknownF.jpg'
                :'http://127.0.0.1:5500/PIDEV_Backend/uploads/unknownH.jpg'} alt="Default User" />
              )}
               
              </div>
              <p className="hidden text-black dark:text-white sm:block">
                {user.username}
              </p>
            </div>
     


            <div className="flex items-center justify-center p-2.5 xl:p-5">
              <p className="text-black dark:text-white">{user.email}</p>
            </div>

            {editingUserId === user._id ? (
            <select
              className="border border-gray-300 rounded-md"
              value={newUserRole}
              onChange={(e) => setNewUserRole(e.target.value)}
            >
              <option value="jobSeeker">Job Seeker</option>
              <option value="professional">Professional</option>
              <option value="teacher">Teacher</option>
            </select>
          ) : (
            <div className="flex items-center justify-center p-2.5 xl:p-5">
              <p className="text-meta-3">{user.role}</p>
            </div>
            )}

        <div className="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
          {user.phoneNumber ? (
            <a href={`https://wa.me/+216${user.phoneNumber}`} className="flex items-center text-black dark:text-white">
              <p className="mr-2">{user.phoneNumber}</p>
              <FaWhatsapp width={18} height={18} className="text-green-500" />
            </a>
          ) : (
            <p className="text-black dark:text-white">Aucun numéro Dispo</p>
          )}
        </div>




            {editingUserId === user._id ? (
              <div className="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
              <div className="flex items-center space-x-3.5">
                <button
                  className="bg-transparent hover:bg-success text-success font-semibold hover:text-white py-2 px-4 border border-success hover:border-transparent rounded"
                  onClick={() => updateUserRole()}
                >
                  Modifier
                </button>
                <button
                  className="bg-transparent hover:bg-danger text-danger font-semibold hover:text-white py-2 px-4 border border-danger hover:border-transparent rounded"
                  onClick={() => {
                    setEditingUserId(null);
                    setNewUserRole('');
                  }}
                >
                  Annuler
                </button>
              </div>
              </div>
            ) : (
            <div className="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
              <p className="text-black dark:text-white"> 
              <div className="flex items-center space-x-3.5">
              <Link to={`/userDetails/${user._id}`}>
              <button className="hover:text-primary">
                      <svg
                        className="fill-current text-blue-600"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M8.99981 14.8219C3.43106 14.8219 0.674805 9.50624 0.562305 9.28124C0.47793 9.11249 0.47793 8.88749 0.562305 8.71874C0.674805 8.49374 3.43106 3.20624 8.99981 3.20624C14.5686 3.20624 17.3248 8.49374 17.4373 8.71874C17.5217 8.88749 17.5217 9.11249 17.4373 9.28124C17.3248 9.50624 14.5686 14.8219 8.99981 14.8219ZM1.85605 8.99999C2.4748 10.0406 4.89356 13.5562 8.99981 13.5562C13.1061 13.5562 15.5248 10.0406 16.1436 8.99999C15.5248 7.95936 13.1061 4.44374 8.99981 4.44374C4.89356 4.44374 2.4748 7.95936 1.85605 8.99999Z"
                          fill=""
                        />
                        <path
                          d="M9 11.3906C7.67812 11.3906 6.60938 10.3219 6.60938 9C6.60938 7.67813 7.67812 6.60938 9 6.60938C10.3219 6.60938 11.3906 7.67813 11.3906 9C11.3906 10.3219 10.3219 11.3906 9 11.3906ZM9 7.875C8.38125 7.875 7.875 8.38125 7.875 9C7.875 9.61875 8.38125 10.125 9 10.125C9.61875 10.125 10.125 9.61875 10.125 9C10.125 8.38125 9.61875 7.875 9 7.875Z"
                          fill=""
                        />
                      </svg>
              </button>
              </Link>
              <button className="hover:text-primary"
                       onClick={() => handleUpdateRole(user._id, user.role)}
                      >
                    <i className="fas fa-pencil-alt text-orange-600"></i>
              </button>

              <button className="hover:text-primary">
              <svg
                    className="fill-current text-danger"
                    viewBox="0 0 960 1000"
                    fill="none"
                    height="18"
                    width="18"
                    
                  >
                    <path d="M480 20c133.333 0 246.667 46.667 340 140s140 206.667 140 340c0 132-46.667 245-140 339S613.333 980 480 980c-132 0-245-47-339-141S0 632 0 500c0-133.333 47-246.667 141-340S348 20 480 20M116 500c0 88 27.333 164.667 82 230l514-514c-66.667-54.667-144-82-232-82-101.333 0-187.333 35.667-258 107S116 398.667 116 500m364 364c101.333 0 187.667-35.667 259-107s107-157 107-257c0-86.667-27.333-164-82-232L250 782c65.333 54.667 142 82 230 82" />
                  </svg>
              </button>
             
                      
                   


                </div>
                    </p>
            </div>
             )}
          </div>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalUsers={filteredUsers.length}
      />
      
    </div>

    
    
  );
  
};




export default TableOne;
