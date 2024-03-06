//import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
//import DefaultLayout from '../../layout/DefaultLayout';
import DefaultLayout from '../../layout/DefaultLayout';
import { validateFirstName, validateLastName,validateUserName,validateEmail,validationLocation,validationPhoneNumber} from '../Profil/validation';
import Sidebarprofil from './Sidebar';
import {useEffect, useState} from 'react';
import DatePickerOne from '../../components/Forms/DatePicker/DatePickerOne';
import {useDispatch, useSelector} from "react-redux";
import {selectCurrentUsername} from "../../ApiSlices/authSlice";
import {useGetUserInfoQuery} from "../../ApiSlices/userApiSlice";
import {updateUserProfile} from "../api";
import {Link, useNavigate} from "react-router-dom";
const UpdateProfile = () => {
  const [activeSection, setActiveSection] = useState('personal');
  const [user, setUser] = useState<any>(null);


  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();
    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      username: '',
      birthDate: '',
      email: '',
      location:'',
      phonenumber:'',
    });
  const dispatch = useDispatch();
  const currentUsername = useSelector(selectCurrentUsername);
  const { data: userInfo = {} } = useGetUserInfoQuery(currentUsername);
  console.log('userInfo:', userInfo);
  console.log('currentUsername:', currentUsername);
  useEffect(() => {

    // const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    // setUser(storedUser);
    // console.log('User Information:', storedUser);

    // Pre-fill the form data
    setFormData({
      firstName: userInfo.firstName || '',
      lastName: userInfo.lastName || '',
      username: userInfo.userName || '',
      birthDate: userInfo.birthDate || '',
      email: userInfo.email || '',
      location: userInfo.location || '',
      phonenumber: userInfo.phonenumber || '',
    });
  }, []);

  const [errors, setErrors] = useState({
      firstName: '',
      lastName: '',
      userName: '',
      birthDate: '',
      email: '',
      location:'',
      phonenumber:'',
    });
    const handleInputChange = (e: { target: { name: string; value: string } }) => {
      const { name, value } = e.target;
      let errorMessage = '';
      if (name === 'firstName') {
        errorMessage = validateFirstName(value);
      } else if (name === 'lastName') {
        errorMessage = validateLastName(value);
      }else if (name=== "userName"){
        errorMessage=validateUserName(value);
      }else if(name === "email"){
        errorMessage = validateEmail(value);
      }else if(name==="location"){
        errorMessage = validationLocation(value)
      }else if(name=== "phonenumber"){
        errorMessage = validationPhoneNumber(value);
      }
      setErrors({
        ...errors,
        [name]: errorMessage,
      });
      setFormData({
        ...formData,
        [name]: value,
      });
    };

  const handleDateChange = (value: string) => {
    handleInputChange({ target: { name: 'birthday', value } });
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const result = await updateUserProfile(formData.username, formData);
      console.log('Profile updated successfully:', result);
      setFormData(prevFormData => ({
        ...prevFormData,
        username: formData.username,
        firstName:formData.firstName,
        lastName:formData.lastName,
        location:formData.location,
        email:formData.email
      }));

       setSuccessMessage('Profile updated successfully');

       const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedUser = { ...storedUser, ...formData };
       localStorage.setItem('user', JSON.stringify(updatedUser));

       setTimeout(() => {
         navigate('/profile');
       }, 2000);
    } catch (error) {
      console.error('Error updating profile:');
      setErrorMessage('Error updating profile');
    }
  };

    return ( 
        
         
        <>
        <DefaultLayout>
  <div className="flex flex-col md:flex-row"> 
    <Sidebarprofil activeSection={activeSection} setActiveSection={setActiveSection} />

    <div className="flex-1 md:ml-64 items-center justify-center "> 
      <div className="gap-9 ">
        <div className={`rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark flex flex-col items-center `}>
          <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark w-full text-center ">
            <h3 className="font-medium text-black dark:text-white">
            {activeSection === 'personal' ? 'Personal Information' : 'Other Information'}
            </h3>
          </div>
          <div>
            {successMessage && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded mt-4">
                {successMessage}
              </div>
            )}

          {errorMessage && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mt-4">
                {errorMessage}
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5 p-6.5 w-full">
          {activeSection === 'personal' && (
            <>
            <div>
              <label className="mb-3 block text-black dark:text-white">
                First Name
              </label>
              <input
                type="text"
                placeholder="FirstName"
                name='firstName'
                value={userInfo.firstName}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-red-500 ${
                  errors.firstName ? 'border-red-500' : '' 
                }`}
              />
               {errors.firstName && (
                            <p className="text-red-500">{errors.firstName}</p>
                          )}
            </div>
            <div>
              <label className="mb-3 block text-black dark:text-white">
                Last Name
              </label>
              <input
                type="text"
                placeholder="LastName"
                name='lastName'
                value={userInfo.lastName}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-red-500 ${
                  errors.lastName ? 'border-red-500' : '' 
                }`}
              />
               {errors.lastName && (
                            <p className="text-red-500">{errors.lastName}</p>
                          )}
            </div>
            <div>
              <label className="mb-3 block text-black dark:text-white">
                Birthday
              </label>
              <DatePickerOne
                  value={userInfo.birthDate}
                  onChange={handleDateChange}/>
            </div>
            <div>
              <label className="mb-3 block text-black dark:text-white">
                UserName
              </label>
              <input
                type="text"
                placeholder="UserName"
                name='userName'
                value={userInfo.username}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-red-500 ${
                  errors.userName ? 'border-red-500' : '' 
                }`}
              />
               {errors.userName && (
                            <p className="text-red-500">{errors.userName}</p>
                          )}
            </div>
            <div>
              <label className="mb-3 block text-black dark:text-white">
                Email
              </label>
              <input
                type="text"
                placeholder="Email"
                name='email'
                value={userInfo.email}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-red-500 ${
                  errors.email ? 'border-red-500' : '' 
                }`}
              />
              {errors.email && (
                            <p className="text-red-500">{errors.email}</p>
                          )}
            </div>
            </>)}
            {activeSection === 'other' && (
                    <>
                      <div>
                        <label className="mb-3 block text-black dark:text-white">
                          Location
                        </label>
                        <input
                          type="text"
                          placeholder="Location"
                          name='location'
                          value={userInfo.location}
                          onChange={handleInputChange}
                          className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-red-500 ${
                            errors.location ? 'border-red-500' : '' 
                          }`}
                        />
                         {errors.location && (
                            <p className="text-red-500">{errors.location}</p>
                          )}
                      </div>
                      <div>
                        <label className="mb-3 block text-black dark:text-white">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          placeholder="Phone Number"
                          name='phonenumber'
                          value={userInfo.phonenumber}
                          onChange={handleInputChange}
                          className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-red-500 ${
                            errors.phonenumber ? 'border-red-500' : '' 
                          }`}
                        />
                         {errors.phonenumber && (
                            <p className="text-red-500">{errors.phonenumber}</p>
                          )}
                      </div>
                      
                    </>
                  )}
          </div>

          <div className="flex justify-center gap-4.5 mb-5">
                      <Link to="/auth/account-security">
                        <button className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white">
                          Account Security
                        </button>
                      </Link>
                      <Link to="/profile">
                    <button
                      className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"

                    >
                      Cancel
                    </button>
                    </Link>
                    <button
                      className=" flex  justify-center rounded-md border  py-2 px-6  text-center font-medium  hover:bg-opacity-90 lg:px-8 xl:px-10 focus:outline-none focus:shadow-outline cursor-pointer 
                    border-red-900 bg-red-800 p-4 text-white transition
                     dark:bg-red-500
               dark:hover:bg-red-400 dark:focus:ring-red-300 dark:border-red-900"
                      type="submit"
                    >
                      Save

                    </button>
                  </div>
          </form>




        </div>
      </div>
    </div>
  </div>

</DefaultLayout>
        </>
        
     );
}
 
export default UpdateProfile;