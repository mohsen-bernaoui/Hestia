//affichages users 
import { useEffect,useState } from "react";
import { getUsers } from "../api";

import { Link } from "react-router-dom";


interface User{
  _id:string;
  username:string;
  email:string;
  role:string;
  birthDate:string;
  status:string;
  image:string;
  sexe:string;
}

const TableOne = () => {

  const [users,setUsers]=useState<User[]>([]);
  const [searchTerm,setSearchTerm]= useState("");
  const filteredUsers=users.filter((user)=>
    Object.values(user).some((value)=>
    typeof value =='string' && value.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
    
    <button
      className="ml-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring focus:ring-blue-500 focus:border-blue-500"
    >
      Search
     </button>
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
              BirthDate
            </h5>
          </div>
          <div className="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 className="text-sm font-medium uppercase xsm:text-base">
              Status
            </h5>
          </div>
        </div>

        {filteredUsers.map((user, key) => (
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
                <img src={user.sexe=='Femme'?'http://127.0.0.1:5500/PIDEV_Backend/uploads/unknownF.jpg'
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

            <div className="flex items-center justify-center p-2.5 xl:p-5">
              <p className="text-meta-3">{user.role}</p>
            </div>

            <div className="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
              <p className="text-black dark:text-white">{user.birthDate}</p>
            </div>

            <div className=" border-b border-[#eee] py-5 px-4 dark:border-strokedark">
            <p
                    className={`inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium ${
                      user.status === 'online'
                        ? 'bg-success text-success'
                        : user.status === 'offline'
                        ? 'bg-danger text-danger'
                        : 'bg-warning text-warning'
                    }`}
                  >
                     {user.status}

                   
                    <div className="flex items-center space-x-3.5">
                    <Link to={`/userDetails/${user._id}`}>
                     <button className="hover:text-primary"  >
                      <svg
                        className="fill-current"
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
                  </div>
                    
                    
                   
                    
                     
                  </p>
                 
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TableOne;
