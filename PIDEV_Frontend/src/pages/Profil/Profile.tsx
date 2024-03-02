import { useEffect, useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import DefaultLayout from '../../layout/DefaultLayout';
import CoverOne from '../../images/cover/cover-01.png';
import userSix from '../../images/user/user-06.png';
import Modal from 'react-modal';import { ChangeEvent } from 'react';
import '@fortawesome/fontawesome-free/css/all.css';
import axios from 'axios';
import {jwtDecode} from "jwt-decode";

const Profile = () => {
  const [user, setUser] = useState<any>(null);
    const navigate = useNavigate();


  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(storedUser);
    console.log('User Information:', storedUser);
  }, []);



  //const [showAddForm, setShowAddForm] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setSelectedImage(imageUrl);
      localStorage.setItem('userImage', imageUrl)
    }
  };
  useEffect(() => {
    const storedImageUrl = localStorage.getItem('userImage');
    if (storedImageUrl) {
      setSelectedImage(storedImageUrl);
    }
  }, []);

  const experiences = [
    {
      title: 'Software Developer',
      company: 'XYZ Company',
      date: 'January 2020 - Present',
      description: 'As a software developer, I work on designing and implementing web applications using cutting-edge technologies.',
    },
    {
      title: 'Intern',
      company: 'ABC Corporation',
      date: 'May 2018 - August 2018',
      description: 'During my internship, I gained valuable experience in project management and collaborated with cross-functional teams.',
    },
    // Add more experiences as needed
  ];
  const [selectedExperience, setSelectedExperience] = useState(experiences[0]);

  const educations = [
    {
      degree: "Bachelor's Degree in Computer Science",
      school: "University of Example",
      graduationYear: "2022",
    },
    {
      degree: "Master's Degree in Web Development",
      school: "Online University",
      graduationYear: "2024",
    },
    {
      degree: "Diploma in Graphic Design",
      school: "Art Institute",
      graduationYear: "2021",
    },
  ]

  const [dropdownVisible, setDropdownVisible] = useState(Array(educations.length).fill(false));

  const toggleDropdown = (index: any) => {
    const newDropdownVisible = [...dropdownVisible];
    newDropdownVisible[index] = !newDropdownVisible[index];
    setDropdownVisible(newDropdownVisible);
  };
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddEducationClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleFormSubmit = (formData: any) => {
    // Traitement du formulaire ici
    // ...

    // Fermer le modal après la soumission du formulaire
    setIsModalOpen(false);
  };


  return (
    <>
      <DefaultLayout>

        <Breadcrumb pageName="Profile" />

        <div className="relative overflow-hidden rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <div className="relative z-20  h-48 md:h-80 lg:h-96 overflow-hidden rounded-t-lg">
            <img
              src={CoverOne}
              alt="profile cover"
              className="h-full w-full rounded-tl-sm rounded-tr-sm object-cover object-center"
            />

            {/* Edit cover photo button */}
            <div className="absolute bottom-4 right-4 z-30 xsm:bottom-8 xsm:right-8">
              <label
                htmlFor="cover"
                className="flex cursor-pointer items-center justify-center gap-2 rounded bg-black py-1 px-2 text-sm font-medium text-white hover:bg-opacity-90 xsm:px-4"
              >
                <input type="file" name="cover" id="cover" className="sr-only" />
                <span>
                {/* Your SVG for edit icon */}
                  <svg
                    className="fill-current"
                    width="16"
                    height="16"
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
                  className="absolute bottom-0 right-0 flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full bg-black text-white hover:bg-opacity-90 sm:bottom-2 sm:right-2"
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

            <div className="mt-1 mr-150  ">
              <h3 className="mb-1.5 text-2xl font-semibold text-black dark:text-white">
                {/* Display user's full name */}
                {user && `${user.firstName} ${user.lastName}`}
              </h3>
              <Link to="/profile/update" className="float-right -mt-7 text-gray-500 hover:text-gray-700 cursor-pointer">
                <i className="fas fa-pencil-alt mr-50 text-gray-500"></i>
              </Link>

              <p className="font-medium">Ui/Ux Designer</p>
              <div className="flex justify-center mt-4">
                <button

                  className="group ml-10 flex justify-center p-2 rounded-md drop-shadow-xl  from-gray-800  font-semibold hover:translate-y-3 hover:rounded-[50%] transition-all duration-500 hover:from-[#331029] hover:to-[#310413]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="1em"
                    height="1.1em"
                    viewBox="0 0 512 512"
                    stroke-width="0"
                    fill="currentColor"
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      d="M444.17 32H70.28C49.85 32 32 46.7 32 66.89v374.72C32 461.91 49.85 480 70.28 480h373.78c20.54 0 35.94-18.21 35.94-38.39V66.89C480.12 46.7 464.6 32 444.17 32zm-273.3 373.43h-64.18V205.88h64.18zM141 175.54h-.46c-20.54 0-33.84-15.29-33.84-34.43 0-19.49 13.65-34.42 34.65-34.42s33.85 14.82 34.31 34.42c-.01 19.14-13.31 34.43-34.66 34.43zm264.43 229.89h-64.18V296.32c0-26.14-9.34-44-32.56-44-17.74 0-28.24 12-32.91 23.69-1.75 4.2-2.22 9.92-2.22 15.76v113.66h-64.18V205.88h64.18v27.77c9.34-13.3 23.93-32.44 57.88-32.44 42.13 0 74 27.77 74 87.64z"
                    ></path>
                  </svg>
                  <span
                    className="absolute text-black opacity-0 group-hover:opacity-100 group-hover:text-gray-700 group-hover:text-sm group-hover:-translate-y-10 duration-700"
                  >
                    Linkedin
                  </span>
                </button>
                <button
                  className="group flex justify-center p-2 rounded-md drop-shadow-xl bg-gradient-to-r from-gray-800   font-semibold hover:translate-y-3 hover:rounded-[50%] transition-all duration-500 hover:from-[#331029] hover:to-[#310413]"

                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 15 15"
                    className="w-5"
                  >
                    <path
                      clip-rule="evenodd"
                      fill-rule="evenodd"
                      fill="currentColor"
                      d="M7.49933 0.25C3.49635 0.25 0.25 3.49593 0.25 7.50024C0.25 10.703 2.32715 13.4206 5.2081 14.3797C5.57084 14.446 5.70302 14.2222 5.70302 14.0299C5.70302 13.8576 5.69679 13.4019 5.69323 12.797C3.67661 13.235 3.25112 11.825 3.25112 11.825C2.92132 10.9874 2.44599 10.7644 2.44599 10.7644C1.78773 10.3149 2.49584 10.3238 2.49584 10.3238C3.22353 10.375 3.60629 11.0711 3.60629 11.0711C4.25298 12.1788 5.30335 11.8588 5.71638 11.6732C5.78225 11.205 5.96962 10.8854 6.17658 10.7043C4.56675 10.5209 2.87415 9.89918 2.87415 7.12104C2.87415 6.32925 3.15677 5.68257 3.62053 5.17563C3.54576 4.99226 3.29697 4.25521 3.69174 3.25691C3.69174 3.25691 4.30015 3.06196 5.68522 3.99973C6.26337 3.83906 6.8838 3.75895 7.50022 3.75583C8.1162 3.75895 8.73619 3.83906 9.31523 3.99973C10.6994 3.06196 11.3069 3.25691 11.3069 3.25691C11.7026 4.25521 11.4538 4.99226 11.3795 5.17563C11.8441 5.68257 12.1245 6.32925 12.1245 7.12104C12.1245 9.9063 10.4292 10.5192 8.81452 10.6985C9.07444 10.9224 9.30633 11.3648 9.30633 12.0413C9.30633 13.0102 9.29742 13.7922 9.29742 14.0299C9.29742 14.2239 9.42828 14.4496 9.79591 14.3788C12.6746 13.4179 14.75 10.7025 14.75 7.50024C14.75 3.49593 11.5036 0.25 7.49933 0.25Z"
                    ></path>
                  </svg>
                  <span
                    className=" text-black absolute opacity-0 group-hover:opacity-100 group-hover:text-gray-700 group-hover:text-sm group-hover:-translate-y-10 duration-700"
                  >
                    GitHub
                  </span>
                </button>
              </div>


            </div>
          </div>
        </div>

        <div className=" mb-10 mt-2 rounded-lg border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
          <div className="grid grid-cols-2  rounded-lg  md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-3xl w-full h-100  cursor-pointer text-2xl font-bold bg-gradient-to-r from-red-500 to-red-700">
              <div className="z-10 absolute w-full h-full peer"></div>

              <div className="absolute peer-hover:-top-20 peer-hover:-left-16 peer-hover:w-[140%] peer-hover:h-[140%] -top-32 -left-16 w-32 h-44 rounded-full bg-red-700 transition-all duration-500"></div>

              <div className="absolute flex text-xl text-center items-end justify-end peer-hover:right-0 peer-hover:rounded-b-none peer-hover:bottom-0 peer-hover:items-center peer-hover:justify-center peer-hover:w-full peer-hover:h-full -bottom-32 -right-90 w-36 h-44 rounded-full bg-red-600 transition-all duration-500">
                <div className="flex flex-col gap-5.5 p-6.5">
                  <div className="flex flex-col">
                    <span className="text-sm text-white dark:text-black">Full Name</span>
                    <label className="text-lg font-semibold text-black dark:text-white">{user && `${user.firstName} ${user.lastName}`}</label>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-white dark:text-black">Mobile</span>
                    <label className="text-lg font-semibold text-black dark:text-white">99637892</label>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-white dark:text-black">Email</span>
                    <label className="text-lg font-semibold text-black dark:text-white">{user && `${user.email}`}</label>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-white dark:text-black">Location</span>
                    <label className="text-lg font-semibold text-black dark:text-white">{user && `${user.location}`}</label>
                  </div>
                </div>
              </div>

              <div className="w-full h-full items-center justify-center flex uppercase text-white">
                Profil Information
              </div>
            </div>

            <div className="w-full md:w-1/2 p-4">
              <div className="text-right mb-4">
                <button
                  className=" rounded-lg relative w-full md:w-50 h-10 cursor-pointer flex items-center border bg-white  group hover:bg-white active:bg-white "
                  data-modal-target="authentication-modal" data-modal-toggle="authentication-modal"
                  onClick={handleAddEducationClick}
                >
                  <span
                    className="text-red-700 font-semibold ml-8 transform group-hover:translate-x-34 transition-all duration-300"
                  >Add Education</span
                  >
                  <span
                    className="absolute right-0 h-full w-10 rounded-lg bg-graydegrade flex items-center justify-center transform group-hover:translate-x-0 group-hover:w-full transition-all duration-300"
                  >
                    <svg
                      className="svg w-8 text-red-700"
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewBox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <line x1="12" x2="12" y1="5" y2="19"></line>
                      <line x1="5" x2="19" y1="12" y2="12"></line>
                    </svg>
                  </span>
                </button>
                <div id="authentication-modal" tabIndex={-1} aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
                  <div className="relative p-4 w-full max-w-md max-h-full">
                  
                    <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
                     
                      <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          Sign in to our platform
                        </h3>
                        <button type="button" className="end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="authentication-modal">
                          <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6" />
                          </svg>
                          <span className="sr-only">Close modal</span>
                        </button>
                      </div>
                      <div className="p-4 md:p-5">
                        <form className="space-y-4" action="#">
                          <div>
                            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                            <input type="email" name="email" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" placeholder="name@company.com" required />
                          </div>
                          <div>
                            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
                            <input type="password" name="password" id="password" placeholder="••••••••" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" required />
                          </div>
                          <div className="flex justify-between">
                            <div className="flex items-start">
                              <div className="flex items-center h-5">
                                <input id="remember" type="checkbox" value="" className="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-600 dark:border-gray-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800" required />
                              </div>
                              <label htmlFor="remember" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Remember me</label>
                            </div>
                            <a href="#" className="text-sm text-blue-700 hover:underline dark:text-blue-500">Lost Password?</a>
                          </div>
                          <button type="submit" className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login to your account</button>
                          <div className="text-sm font-medium text-gray-500 dark:text-gray-300">
                            Not registered? <a href="#" className="text-blue-700 hover:underline dark:text-blue-500">Create account</a>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>




              </div>
              <ul className="grid gap-4">
                {educations.map((edu, index) => (
                  <li key={index} className=" relative p-4 border border-gray-200 rounded-md w-full md:w-100 transition-transform transform hover:scale-105 cursor-pointer">

                    <button id={`dropdownButton_${index}`} data-dropdown-toggle={`dropdown_${index}`} className=" absolute top-2 right-2  ml-90 inline-block text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-1.5" onClick={() => toggleDropdown(index)} type="button">
                      <span className="sr-only">Open dropdown</span>
                      <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 3">
                        <path d="M2 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.041 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM14 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
                      </svg>
                      <div id={`dropdown_${index}`} className="z-10 hidden text-base list-none bg-white divide-y divide-gray-100 rounded-lg shadow w-44  dark:bg-gray-700">
                        <ul className="py-2" aria-labelledby={`dropdownButton_${index}`}>
                          <li>
                            <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Edit</a>
                          </li>
                          <li>
                            <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">Delete</a>
                          </li>
                        </ul>
                      </div>
                    </button>


                    <h4 className="text-lg font-semibold text-black dark:text-white">{edu.degree}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-300">{edu.school} - {edu.graduationYear}</p>

                  </li>
                ))}
              </ul>

            </div>
          </div>
        </div>
        {/* *******************************Experience********   */}
        {/* Section Expérience */}
        <div className="mb-10 rounded-lg bg-white border border-stroke shadow-md dark:border-strokedark dark:bg-boxdark">
          <div className="flex items-center rounded-lg justify-between border-b border-stroke p-4 px-6.5 dark:border-strokedark bg-gradient-to-r from-graydegrade to-graydouble">
            <h3 className="font-medium text-lg  w-full h-full uppercase text-black">Experience</h3>
            <button
              className=" cursor-pointer outline-none hover:rotate-90 duration-300"
              title="Add New"
            >
              <svg
                className="stroke-black fill-none group-hover:fill-graydouble group-active:stroke-teal-200 group-active:fill-teal-600 group-active:duration-0 duration-300"
                viewBox="0 0 24 24"
                height="30px"
                width="30px"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-width="1.5"
                  d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
                ></path>
                <path stroke-width="1.5" d="M8 12H16"></path>
                <path stroke-width="1.5" d="M12 16V8"></path>
              </svg>
            </button>
          </div>

          <div className="flex p-4">
            <div className="w-1/4">
              <ul className="flex flex-col">
                {experiences.map((exp, index) => (
                  <li key={index} className={`cursor-pointer p-2 hover:bg-gray-100 ${exp === selectedExperience ? 'bg-gray-100' : ''}`} onClick={() => setSelectedExperience(exp)}>
                    <span className="text-sm font-semibold text-black dark:text-white">{exp.title}</span>
                    <span className="text-xs text-gray-500">{exp.company}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-3/4 p-4">
              {selectedExperience ? (
                <>
                  <h4 className="text-lg font-semibold text-red-700 dark:text-white">{selectedExperience.title}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-300">{selectedExperience.date}</p>
                  <p className="text-gray-600 dark:text-gray-400">{selectedExperience.description}</p>
                </>
              ) : (
                <p className="text-gray-500">Sélectionnez une expérience pour voir les détails.</p>
              )}
            </div>
          </div>
        </div>

        {/* *******************************project********   */}
        <div className="mb-2 rounded-lg bg-white border border-stroke shadow-md dark:border-strokedark dark:bg-boxdark">
          <div className="flex items-center  rounded-lg justify-between border-b border-stroke p-4 px-6.5 dark:border-strokedark bg-gradient-to-r from-graydegrade to-graydouble">
            <h3 className="font-medium text-lg text-black  w-full h-full uppercase dark:text-white">Projects</h3>
            <button
              className=" cursor-pointer outline-none hover:rotate-90 duration-300"
              title="Add New"
            >
              <svg
                className="stroke-black fill-none group-hover:fill-graydouble group-active:stroke-teal-200 group-active:fill-teal-600 group-active:duration-0 duration-300"
                viewBox="0 0 24 24"
                height="30px"
                width="30px"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  stroke-width="1.5"
                  d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
                ></path>
                <path stroke-width="1.5" d="M8 12H16"></path>
                <path stroke-width="1.5" d="M12 16V8"></path>
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6.5">
            {/* Project Entry 1 */}
            <div className="rounded-md bg-gradient-to-r from-red-500 to-red-500 p-6.5 text-white hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300">
              <h4 className="text-lg font-semibold">E-Commerce Website</h4>
              <p className="text-sm mb-2">2021 - Ongoing</p>
              <p className="text-sm mb-4">
                Developed a fully functional e-commerce website with features such as product catalog, user authentication, and online payment integration.
              </p>
              <span className="text-xs font-bold bg-white text-red-500 py-1 px-2 rounded-full">
                Featured Project
              </span>
            </div>

            {/* Project Entry 2 */}
            <div className="rounded-md bg-gradient-to-r from-yellow-400 to-yellow-600 p-6.5 text-white hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300">
              <h4 className="text-lg font-semibold">Task Management App</h4>
              <p className="text-sm mb-2">2020 - 2021</p>
              <p className="text-sm mb-4">
                Created a task management application to streamline workflow and improve team collaboration.
              </p>
              <span className="text-xs font-bold bg-white text-yellow-500 py-1 px-2 rounded-full">
                Ongoing Project
              </span>
            </div>

            {/* Add more Project Entries here */}
          </div>
        </div>
        <Modal
          isOpen={isModalOpen}
          onRequestClose={handleCloseModal}
        >
          {/* Contenu de votre formulaire */}
          <form onSubmit={(e) => { e.preventDefault(); handleFormSubmit(educations); }}>
            <label>degree</label>
            <input type='text'></input>
            <label>school</label>
            <input type='text'></input>
            <button type="submit">Submit</button>
          </form>
          <button className="mt-4" onClick={handleCloseModal}>
            Fermer le modal
          </button>
        </Modal>
      </DefaultLayout >



    </>

  );
};

export default Profile;
