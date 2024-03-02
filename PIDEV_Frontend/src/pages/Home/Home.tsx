import React from 'react';
import HomePageLayout from '../../layout/HomePageLayout';
import SignUpCard from '../../components/Cards/SignUpCard';
import WelcomeCard from '../../components/Cards/WelcomeCard';

const Home: React.FC = () => {
  return (
    <HomePageLayout>
      <WelcomeCard/>
      <SignUpCard/>
      </HomePageLayout>
      )
};
export default Home;