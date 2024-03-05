import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import Loader from './common/Loader';
import PageTitle from './components/PageTitle';
import SignIn from './pages/Authentication/SignIn';
import Calendar from './pages/Calendar';
import Chart from './pages/Chart';
import ECommerce from './pages/Dashboard/ECommerce';
import FormElements from './pages/Form/FormElements';
import FormLayout from './pages/Form/FormLayout';
import Profile from './pages/Profil/Profile';
import Settings from './pages/Settings';
import Tables from './pages/Tables';
import Alerts from './pages/UiElements/Alerts';
import Buttons from './pages/UiElements/Buttons';
import UpdateProfile from './pages/Profil/Updateprof';
import UserDetails from './pages/UserDetails';
import OtherProfile from './pages/Profil/viewotheruser';
import Unauthorized from './pages/ErrorPages/unauthorized';
import Welcome from './pages/Authentication/Welcome';
import Login from './pages/Authentication/SignInTest';
import ProfileTest from './pages/Profil/profileTest';
import PersistLogin from "./pages/Authentication/PersistLogin";
import Home from './pages/Home/Home';
import EmailVerif from './pages/Authentication/Reset_Password/EmailVerif';
import ResetPasswordPage from './pages/Authentication/Reset_Password/resetpassword';
import UpdatePassword from './layouts/authentication/components/Security/UpdatePassword/UpdatePassword';
import AccountSecurity from './layouts/authentication/components/Security/AccountSecurity/AccountSecurity';
import ChoiceOne from './pages/Authentication/Role/choiceOne';
import SignUpCompany from './pages/Authentication/SignUpCompany';
import SignUpTeacher from './pages/Authentication/SignUpTeacher';
import Profiletest from './pages/Profil/profil';
import SecurityQuestions from './pages/Authentication/Reset_Password/SecurityQuestions/SecurityQuestions';
function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  return loading ? (
    <Loader />
  ) : (
    <>
      <Routes>
        <Route
          index
          element={
            <>
              <PageTitle title="eCommerce Dashboard | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Home />
            </>
          }
        />
        <Route
          path="/Unauthorized"
          element={
            <>
              <Unauthorized />
            </>
          }
        />
        <Route
          path="/welcome"
          element={
            <>
              <Welcome />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <Login />
            </>
          }
        />
        <Route
          path="/ProfileTest"
          element={
            <>
              <ProfileTest />
            </>
          }
        />
        <Route
          path="/calendar"
          element={
            <>
              <PageTitle title="Calendar | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Calendar />
            </>
          }
        />
        <Route
          path="/profile"
          element={
            <>
              <PageTitle title="Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Profile />
            </>
          }
        />
         <Route
          path="/UserDetails/:id"
          element={
            <>
              <PageTitle title="UserDetails | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <UserDetails />
            </>
          }
        />
        <Route
          path="/profile/update"
          element={
            <>
              <PageTitle title="Update Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <UpdateProfile />
            </>
          }
        />
          <Route element={<PersistLogin/>}>
              <Route
                  path="/profile"
                  element={
                      <>
                          <PageTitle title="Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
                          <Profile />
                      </>
                  }
              />
              <Route
                  path="/profile/update"
                  element={
                      <>
                          <PageTitle title="Update Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
                          <UpdateProfile />
                      </>
                  }
              />
          </Route>
        <Route
          path="/profiles/:username"
          element={
            <>
              <PageTitle title="Update Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <OtherProfile />
            </>
          }
        />
         <Route
          path="/profiletest"
          element={
            <>
              <PageTitle title="Update Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
             <Profiletest/>
            </>
          }
        />
         <Route
          path="/profiletest"
          element={
            <>
              <PageTitle title="Update Profile | TailAdmin - Tailwind CSS Admin Dashboard Template" />
             <Profiletest/>
            </>
          }
        />
        <Route
          path="/forms/form-elements"
          element={
            <>
              <PageTitle title="Form Elements | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <FormElements />
            </>
          }
        />
        <Route
          path="/forms/form-layout"
          element={
            <>
              <PageTitle title="Form Layout | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <FormLayout />
            </>
          }
        />
        <Route
          path="/tables"
          element={
            <>
              <PageTitle title="Tables | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Tables />
            </>
          }
        />
        <Route
          path="/settings"
          element={
            <>
              <PageTitle title="Settings | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Settings />
            </>
          }
        />
        <Route
          path="/chart"
          element={
            <>
              <PageTitle title="Basic Chart | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Chart />
            </>
          }
        />
        <Route
          path="/ui/alerts"
          element={
            <>
              <PageTitle title="Alerts | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Alerts />
            </>
          }
        />
        <Route
          path="/ui/buttons"
          element={
            <>
              <PageTitle title="Buttons | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <Buttons />
            </>
          }
        />
        <Route
          path="/auth/signin"
          element={
            <>
              <PageTitle title="Signin | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <SignIn />
            </>
          }
        />
        <Route
          path="/auth/signup"
          element={
            <>
              <PageTitle title="Signup | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <SignUpTeacher />
            </>
          }
        />

        <Route
          path="/auth/SignUpCompany"
          element={
            <>
              <PageTitle title="Signup | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <SignUpCompany />
            </>
          }
        />
        <Route
          path="/auth/choice"
          element={
            <>
              <PageTitle title="Choose | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <ChoiceOne />
            </>
          }
        />
        <Route
        path='/pages/settings'
        element={
          <>
          <PageTitle title="Settings | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <Settings />
          </>
        }
        />
        <Route
        path='/pages/settings/updatePassword'
        element={
          <>
          <PageTitle title="update Password  | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <UpdatePassword />
          </>
        }
        />
        <Route
        path='/pages/settings'
        element={
          <>
          <PageTitle title="Settings | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <Settings />
          </>
        }
        />
        <Route
        path='/pages/settings/updatePassword'
        element={
          <>
          <PageTitle title="update Password  | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <UpdatePassword />
          </>
        }
        />
        <Route
          path="/auth/EmailVerif"
          element={
            <>
              <PageTitle title="EmailVerif | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <EmailVerif />
            </>
          }
        />
        <Route
          path="/auth/reset-password/:_id/:token"
          element={
            <>
              <PageTitle title="ResetPasswordPage | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <ResetPasswordPage />
            </>
          }
        />
        <Route
        path='/pages/settings'
        element={
          <>
          <PageTitle title="Settings | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <Settings />
          </>
        }
        />
        <Route
        path='/pages/settings/updatePassword'
        element={
          <>
          <PageTitle title="update Password  | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <UpdatePassword />
          </>
        }
        />
        <Route
        path='/pages/settings'
        element={
          <>
          <PageTitle title="Settings | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <Settings />
          </>
        }
        />
        <Route
        path='/pages/settings/updatePassword'
        element={
          <>
          <PageTitle title="update Password  | TailAdmin - Tailwind CSS Admin Dashboard Template" />
          <UpdatePassword />
          </>
        }
        />
        <Route
          path="/auth/EmailVerif"
          element={
            <>
              <PageTitle title="EmailVerif | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <EmailVerif />
            </>
          }
        />
        <Route
          path="/auth/reset-password/:_id/:token"
          element={
            <>
              <PageTitle title="ResetPasswordPage | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <ResetPasswordPage />
            </>
          }
        />
        <Route
          path="/auth/account-security"
          element={
            <>
              <PageTitle title="Account Security | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <AccountSecurity />
            </>
          }
        />
        <Route
          path="/auth/security-questions"
          element={
            <>
              <PageTitle title="Security Questions | TailAdmin - Tailwind CSS Admin Dashboard Template" />
              <SecurityQuestions />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;
