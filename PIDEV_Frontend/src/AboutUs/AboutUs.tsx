import React from 'react';
import DefaultLayout from '../layout/DefaultLayout';

import { motion } from "framer-motion";
import  { WavyBackground }  from "./wavy-background";
const AboutUs: React.FC = () => {
    return (
        <DefaultLayout>
            <WavyBackground className="max-w-4xl mx-auto pb-40">
                <p className="text-2xl md:text-4xl lg:text-7xl text-red-700 font-bold inter-var text-center">
                    About Us
                </p>
                <p className="text-base md:text-lg mt-4 text-black font-normal inter-var text-center">
                    Leverage the power of canvas to create a beautiful hero section
                </p>
            </WavyBackground>
        </DefaultLayout>
    );

};

export default AboutUs;