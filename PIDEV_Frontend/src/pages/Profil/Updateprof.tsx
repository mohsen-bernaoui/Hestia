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
const UpdateProfile = () => {
  const [activeSection, setActiveSection] = useState('personal');
  const [user, setUser] = useState<any>(null);


    const [formData, setFormData] = useState({
      firstName: '',
      lastName: '',
      userName: '',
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
      userName: userInfo.userName || '',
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
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (Object.values(errors).every((error) => error === '')) {
        console.log('Formulaire soumis !', formData);
      } else {
        console.log('Le formulaire a des erreurs. Veuillez les corriger.');
      }
    };
    return ( 
        
         
        <>
        <DefaultLayout>
  <div className="flex"> 
    <Sidebarprofil activeSection={activeSection} setActiveSection={setActiveSection} />

    <div className="flex-1 ml-64 items-center justify-center "> 
      <div className="gap-9 ">
        <div className={`rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark flex flex-col items-center`}>
          <div className="border-b border-stroke py-4 px-6.5 dark:border-strokedark w-full text-center">
            <h3 className="font-medium text-black dark:text-white">
            {activeSection === 'personal' ? 'Personal Information' : 'Other Information'}
            </h3>
          </div>
          <form onSubmit={handleSubmit} className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5.5 p-6.5 w-full">
          {activeSection === 'personal' && (
            <>
            <div>
              <label className="mb-3 block text-black dark:text-white">
                FirstName
              </label>
              <input
                type="text"
                placeholder="FirstName"
                name='firstName'
                value={formData.firstName}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
                  errors.firstName ? 'border-red-500' : '' 
                }`}
              />
               {errors.firstName && (
                            <p className="text-red-500">{errors.firstName}</p>
                          )}
            </div>
            <div>
              <label className="mb-3 block text-black dark:text-white">
                LastName
              </label>
              <input
                type="text"
                placeholder="LastName"
                name='lastName'
                value={formData.lastName}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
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
                  value={formData.birthDate}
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
                value={formData.userName}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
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
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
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
                          onChange={handleInputChange}
                          className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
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
                          onChange={handleInputChange}
                          className={`w-full rounded-lg border-[1.5px] border-stroke bg-transparent py-3 px-5 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary ${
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
          <button type="submit"  className="bg-blue-500 text-white py-2 px-4 rounded ml-55">Update</button>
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