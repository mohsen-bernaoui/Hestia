import React from 'react';
import HomePageLayout from '../../layout/HomePageLayout';
import SignUpCard from '../../components/Cards/SignUpCard';
import WelcomeCard from '../../components/Cards/WelcomeCard';
import TeamCard from "../../components/Cards/TeamCard";

const Home: React.FC = () => {
  return (
    <HomePageLayout>
      <WelcomeCard/>
      <SignUpCard/>
        <TeamCard/>
      </HomePageLayout>
      )
};
export default Home;