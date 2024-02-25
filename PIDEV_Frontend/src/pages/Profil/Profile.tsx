import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import DefaultLayout from '../../layout/DefaultLayout';
import CoverOne from '../../images/cover/cover-01.png';
import userSix from '../../images/user/user-06.png';

import {ChangeEvent } from 'react';
import '@fortawesome/fontawesome-free/css/all.css';

interface UserData {
  firstName: string;
  lastName: string;
}
const Profile = () => {
  const navigate = useNavigate()
  const [userData, setUserData] = useState<UserData | null>(null);
  const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
        setUser(storedUser);
        console.log('User Information:', storedUser);

        const authToken = localStorage.getItem('token');
        if (authToken) {
            const storedUserData = localStorage.getItem('userData');

            if (storedUserData) {
                const parsedUserData = JSON.parse(storedUserData);
                setUserData(parsedUserData);
            } else {
                fetch('http://localhost:3001/user/profile', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${authToken}`,
                    },
                })
                    .then(response => {
                        if (!response.ok) {
                            console.error('Auto-login failed:', response.statusText);
                            navigate('/auth/signin');
                        } else {
                            console.log('Auto-login successful');
                            return response.json();
                        }
                    })
                    .then(user => {
                        localStorage.setItem('userData', JSON.stringify(user));
                        setUserData(user);
                        console.log('User Data:', user);
                    })
                    .catch(error => {
                        console.error('An error occurred during auto-login:', error);
                    });
            }
        }
    }, []);




  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setSelectedImage(imageUrl);
    }
  };
 
   

  return (
    
      <DefaultLayout>
        {/* Breadcrumb component */}
        <Breadcrumb pageName="Profile" />

        {/* Main profile container */}
        <div
          className="overflow-hidden rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          {/* Cover photo */}
          <div className="relative z-20 h-35 md:h-65">
            {/* Your cover photo image */}
            <img
              src={CoverOne}
              alt="profile cover"
              className="h-full w-full rounded-tl-sm rounded-tr-sm object-cover object-center"
            />

            {/* Edit cover photo button */}
            <div className="absolute bottom-1 right-1 z-10 xsm:bottom-4 xsm:right-4">
              <label
                htmlFor="cover"
                className="flex cursor-pointer items-center justify-center gap-2 rounded bg-primary py-1 px-2 text-sm font-medium text-white hover:bg-opacity-90 xsm:px-4"
              >
                <input type="file" name="cover" id="cover" className="sr-only" />
                <span>
                {/* Your SVG for edit icon */}
                  <svg
                    className="fill-current"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                  {/* Your SVG path */}
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M4.76464 1.42638C4.87283 1.2641 5.05496 1.16663 5.25 1.16663H8.75C8.94504 1.16663 9.12717 1.2641 9.23536 1.42638L10.2289 2.91663H12.25C12.7141 2.91663 13.1592 3.101 13.4874 3.42919C13.8156 3.75738 14 4.2025 14 4.66663V11.0833C14 11.5474 13.8156 11.9925 13.4874 12.3207C13.1592 12.6489 12.7141 12.8333 12.25 12.8333H1.75C1.28587 12.8333 0.840752 12.6489 0.512563 12.3207C0.184375 11.9925 0 11.5474 0 11.0833V4.66663C0 4.2025 0.184374 3.75738 0.512563 3.42919C0.840752 3.101 1.28587 2.91663 1.75 2.91663H3.77114L4.76464 1.42638ZM5.56219 2.33329L4.5687 3.82353C4.46051 3.98582 4.27837 4.08329 4.08333 4.08329H1.75C1.59529 4.08329 1.44692 4.14475 1.33752 4.25415C1.22812 4.36354 1.16667 4.51192 1.16667 4.66663V11.0833C1.16667 11.238 1.22812 11.3864 1.33752 11.4958C1.44692 11.6052 1.59529 11.6666 1.75 11.6666H12.25C12.4047 11.6666 12.5531 11.6052 12.6625 11.4958C12.7719 11.3864 12.8333 11.238 12.8333 11.0833V4.66663C12.8333 4.51192 12.7719 4.36354 12.6625 4.25415C12.5531 4.14475 12.4047 4.08329 12.25 4.08329H9.91667C9.72163 4.08329 9.53949 3.98582 9.4313 3.82353L8.43781 2.33329H5.56219Z"
                      fill="white"
                    />
                    {/* Your SVG path */}
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M6.99992 5.83329C6.03342 5.83329 5.24992 6.61679 5.24992 7.58329C5.24992 8.54979 6.03342 9.33329 6.99992 9.33329C7.96642 9.33329 8.74992 8.54979 8.74992 7.58329C8.74992 6.61679 7.96642 5.83329 6.99992 5.83329ZM4.08325 7.58329C4.08325 5.97246 5.38909 4.66663 6.99992 4.66663C8.61075 4.66663 9.91659 5.97246 9.91659 7.58329C9.91659 9.19412 8.61075 10.5 6.99992 10.5C5.38909 10.5 4.08325 9.19412 4.08325 7.58329Z"
                      fill="white"
                    />
                </svg>
              </span>
              <span>Edit</span>
            </label>
          </div>
        </div>

        <div className="px-4 pb-6 text-center lg:pb-8 xl:pb-11.5">
          <div className="relative z-30 ml-10 -mt-22 h-30 w-full max-w-30 rounded-full bg-white/20 p-1 backdrop-blur sm:h-44 sm:max-w-44 sm:p-3">
            <div className="relative drop-shadow-2">
            {selectedImage ? (
            <img src={selectedImage} alt="profile" />
          ) : (
            <img src={userSix} alt="profile" />
          )}
              <label
                htmlFor="profile"
                className="absolute bottom-0 right-0 flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full bg-primary text-white hover:bg-opacity-90 sm:bottom-2 sm:right-2"
              >
                <svg
                  className="fill-current"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4.76464 1.42638C4.87283 1.2641 5.05496 1.16663 5.25 1.16663H8.75C8.94504 1.16663 9.12717 1.2641 9.23536 1.42638L10.2289 2.91663H12.25C12.7141 2.91663 13.1592 3.101 13.4874 3.42919C13.8156 3.75738 14 4.2025 14 4.66663V11.0833C14 11.5474 13.8156 11.9925 13.4874 12.3207C13.1592 12.6489 12.7141 12.8333 12.25 12.8333H1.75C1.28587 12.8333 0.840752 12.6489 0.512563 12.3207C0.184375 11.9925 0 11.5474 0 11.0833V4.66663C0 4.2025 0.184374 3.75738 0.512563 3.42919C0.840752 3.101 1.28587 2.91663 1.75 2.91663H3.77114L4.76464 1.42638ZM5.56219 2.33329L4.5687 3.82353C4.46051 3.98582 4.27837 4.08329 4.08333 4.08329H1.75C1.59529 4.08329 1.44692 4.14475 1.33752 4.25415C1.22812 4.36354 1.16667 4.51192 1.16667 4.66663V11.0833C1.16667 11.238 1.22812 11.3864 1.33752 11.4958C1.44692 11.6052 1.59529 11.6666 1.75 11.6666H12.25C12.4047 11.6666 12.5531 11.6052 12.6625 11.4958C12.7719 11.3864 12.8333 11.238 12.8333 11.0833V4.66663C12.8333 4.51192 12.7719 4.36354 12.6625 4.25415C12.5531 4.14475 12.4047 4.08329 12.25 4.08329H9.91667C9.72163 4.08329 9.53949 3.98582 9.4313 3.82353L8.43781 2.33329H5.56219Z"
                    fill=""
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.00004 5.83329C6.03354 5.83329 5.25004 6.61679 5.25004 7.58329C5.25004 8.54979 6.03354 9.33329 7.00004 9.33329C7.96654 9.33329 8.75004 8.54979 8.75004 7.58329C8.75004 6.61679 7.96654 5.83329 7.00004 5.83329ZM4.08337 7.58329C4.08337 5.97246 5.38921 4.66663 7.00004 4.66663C8.61087 4.66663 9.91671 5.97246 9.91671 7.58329C9.91671 9.19412 8.61087 10.5 7.00004 10.5C5.38921 10.5 4.08337 9.19412 4.08337 7.58329Z"
                    fill=""
                  />
                </svg>
                <input
                  type="file"
                  name="profile"
                  id="profile"
                  className="sr-only"
                  onChange={handleImageChange}
                />
              </label>
            </div>
          </div>
          <div className="mt-4 mr-150  ">
            <h3 className="mb-1.5 text-2xl  font-semibold text-black dark:text-white">
              Danish Heilium
            </h3>
           
            <p className="font-medium">Ui/Ux Designer</p>
            <Link to="/profile/update"className="float-right -mt-7 text-gray-500 hover:text-gray-700 cursor-pointer">
              <i className="fas fa-pencil-alt text-gray-500"></i>
             </Link>
                <span>Edit</span>

            </div>
          </div>

          {/* User details section */}
          <div className="px-4 pb-6 text-center lg:pb-8 xl:pb-11.5">
            {/* User profile image */}
            <div
              className="relative z-30 ml-10 -mt-22 h-30 w-full max-w-30 rounded-full bg-white/20 p-1 backdrop-blur sm:h-44 sm:max-w-44 sm:p-3">
              <div className="relative drop-shadow-2">
                {/* Your user profile image */}
                <img src={userSix} alt="profile" />

                {/* Edit profile image button */}
                <label
                  htmlFor="profile"
                  className="absolute bottom-0 right-0 flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full bg-primary text-white hover:bg-opacity-90 sm:bottom-2 sm:right-2"
                >
                  <svg
                    className="fill-current"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M4.76464 1.42638C4.87283 1.2641 5.05496 1.16663 5.25 1.16663H8.75C8.94504 1.16663 9.12717 1.2641 9.23536 1.42638L10.2289 2.91663H12.25C12.7141 2.91663 13.1592 3.101 13.4874 3.42919C13.8156 3.75738 14 4.2025 14 4.66663V11.0833C14 11.5474 13.8156 11.9925 13.4874 12.3207C13.1592 12.6489 12.7141 12.8333 12.25 12.8333H1.75C1.28587 12.8333 0.840752 12.6489 0.512563 12.3207C0.184375 11.9925 0 11.5474 0 11.0833V4.66663C0 4.2025 0.184374 3.75738 0.512563 3.42919C0.840752 3.101 1.28587 2.91663 1.75 2.91663H3.77114L4.76464 1.42638ZM5.56219 2.33329L4.5687 3.82353C4.46051 3.98582 4.27837 4.08329 4.08333 4.08329H1.75C1.59529 4.08329 1.44692 4.14475 1.33752 4.25415C1.22812 4.36354 1.16667 4.51192 1.16667 4.66663V11.0833C1.16667 11.238 1.22812 11.3864 1.33752 11.4958C1.44692 11.6052 1.59529 11.6666 1.75 11.6666H12.25C12.4047 11.6666 12.5531 11.6052 12.6625 11.4958C12.7719 11.3864 12.8333 11.238 12.8333 11.0833V4.66663C12.8333 4.51192 12.7719 4.36354 12.6625 4.25415C12.5531 4.14475 12.4047 4.08329 12.25 4.08329H9.91667C9.72163 4.08329 9.53949 3.98582 9.4313 3.82353L8.43781 2.33329H5.56219Z"
                      fill=""
                    />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M7.00004 5.83329C6.03354 5.83329 5.25004 6.61679 5.25004 7.58329C5.25004 8.54979 6.03354 9.33329 6.99992 9.33329C7.96642 9.33329 8.75004 8.54979 8.75004 7.58329C8.75004 6.61679 7.96642 5.83329 7.00004 5.83329ZM4.08337 7.58329C4.08337 5.97246 5.38921 4.66663 6.99992 4.66663C8.61075 4.66663 9.91659 5.97246 9.91659 7.58329C9.91659 9.19412 8.61075 10.5 6.99992 10.5C5.38921 10.5 4.08337 9.19412 4.08337 7.58329Z"
                      fill=""
                    />
                  </svg>
                </label>
              </div>
            </div>

            {/* User information */}
            <div className="mt-4 mr-150">
              <h3 className="mb-1.5 text-2xl font-semibold text-black dark:text-white">
                {/* Display user's full name */}
                  {user && `${user.firstName} ${user.lastName}`}
              </h3>


              {/* Display user's role */}
              <p className="font-medium">Ui/Ux Designer</p>

              {/* Link to profile update page */}
              <Link to="/profile/update" className="float-right -mt-7 text-gray-500 hover:text-gray-700 cursor-pointer">
                <i className="fas fa-pencil-alt text-gray-500"></i>
              </Link>
            </div>
          </div>
          
        </div>
        <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
              <h3 className="font-medium text-black dark:text-white">
                Profil Information
              </h3>
             
            </div>
           
            <div className="flex flex-col gap-5.5 p-6.5">
            <div className="flex flex-col">
               <span className="text-sm text-gray-500 dark:text-gray-300">Full Name</span>
               <label className="text-lg font-semibold text-gray-800 dark:text-white">John Doe</label>
            </div>
           <div className="flex flex-col">
                <span className="text-sm text-gray-500 dark:text-gray-300">Mobile</span>
                <label className="text-lg font-semibold text-gray-800 dark:text-white">+1 (123) 456-7890</label>
           </div>
          <div className="flex flex-col">
               <span className="text-sm text-gray-500 dark:text-gray-300">Email</span>
              <label className="text-lg font-semibold text-gray-800 dark:text-white">john.doe@example.com</label>
          </div>
           <div className="flex flex-col">
              <span className="text-sm text-gray-500 dark:text-gray-300">Location</span>
             <label className="text-lg font-semibold text-gray-800 dark:text-white">City, Country</label>
          </div>
            </div>
          </div>
          {/* *******************************Experience********   */ }
          <div className="rounded-md bg-white border border-stroke shadow-md dark:border-strokedark dark:bg-boxdark">
          <div className="flex items-center justify-between border-b border-stroke p-4 px-6.5 dark:border-strokedark">
           <h3 className="font-medium text-lg text-black dark:text-white">
             Experience
           </h3>
           <span className="text-gray-500 hover:text-gray-700 cursor-pointer">
           <i className="fas fa-plus"></i> Add Experience
           </span>
          </div>
          <div className="flex flex-col p-6.5">
          <div className="mb-4">
             <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
             Software Developer at XYZ Company
             </h4>
              <p className="text-sm text-gray-500 dark:text-gray-300">January 2020 - Present</p>
              <p className="text-gray-600 dark:text-gray-400">
               As a software developer, I work on designing and implementing web applications using cutting-edge technologies.
              </p>
          </div>
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
             Intern at ABC Corporation
            </h4>
             <p className="text-sm text-gray-500 dark:text-gray-300">May 2018 - August 2018</p>
             <p className="text-gray-600 dark:text-gray-400">
              During my internship, I gained valuable experience in project management and collaborated with cross-functional teams.
            </p>
         </div>
       </div>
      </div>
       {/* *******************************project********   */ }
       <div className="rounded-md bg-white border border-stroke shadow-md dark:border-strokedark dark:bg-boxdark">
      <div className="flex items-center justify-between border-b border-stroke p-4 px-6.5 dark:border-strokedark">
       <h3 className="font-medium text-lg text-black dark:text-white">
       Projects
       </h3>
       <span className="text-gray-500 hover:text-gray-700 cursor-pointer">
        <i className="fas fa-plus"></i> Add Project
       </span>
      </div>
  
      <div className="flex flex-col p-6.5">
       <div className="mb-4">
         <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
        E-Commerce Website
        </h4>
      <p className="text-sm text-gray-500 dark:text-gray-300">2021 - Ongoing</p>
      <p className="text-gray-600 dark:text-gray-400">
        Developed a fully functional e-commerce website with features such as product catalog, user authentication, and online payment integration.
       </p>
      </div>
      <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Task Management App
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-300">2020 - 2021</p>
                <p className="text-gray-600 dark:text-gray-400">
                  Created a task management application to streamline workflow and improve team collaboration.
                </p>
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="rounded-md bg-white border border-stroke shadow-md dark:border-strokedark dark:bg-boxdark">
            <div className="flex items-center justify-between border-b border-stroke p-4 px-6.5 dark:border-strokedark">
              <h3 className="font-medium text-lg text-black dark:text-white">
                Education
              </h3>
              <span className="text-gray-500 hover:text-gray-700 cursor-pointer">
              <i className="fas fa-plus"></i> Add Education
            </span>
            </div>

            {/* Individual Education Entries */}
            <div className="flex flex-col p-6.5">
              {/* Education Entry 1 */}
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Bachelor's Degree in Computer Science
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-300">University Name - Graduation Year</p>
              </div>

              {/* Education Entry 2 */}
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Online Web Development Course
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-300">Online Platform - Completion Year</p>
              </div>
  </div>
</div>

      
    </DefaultLayout>
    
  );
};

export default Profile;
