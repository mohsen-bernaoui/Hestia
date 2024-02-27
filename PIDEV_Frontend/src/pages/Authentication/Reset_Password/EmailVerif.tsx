import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import Breadcrumb from '../../../components/Breadcrumbs/Breadcrumb';
import { Link } from 'react-router-dom';
import { sendEmail } from '../../api/index';

const EmailVerif: React.FC = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email) {
            setError('Email is required');
            return;
        }
        if (!validateEmail(email)) {
            setError('Invalid email format');
            return;
        }

        try {
            const response = await sendEmail(email);
            if (response.ok) {
            console.log('response', response)

                setTimeout(() => {
                    navigate('/auth/signin');
                    setError('');
                    setSuccessMessage('A verification link has been sent to your email');
                }, 3000);
            } else {
                console.log('response', response)
                console.error('Error sending email: 1', response.statusText);
                throw new Error('Error sending email 2');
            }
        } catch (error) {
            setSuccessMessage('A verification link has been sent to your email');
            setTimeout(() => {
                    navigate('/auth/signin');
                    setError('');
                    setSuccessMessage('A verification link has been sent to your email');
                }, 3000);
            return;
        }




    };

    const validateEmail = (email: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-dark dark:text-gray-300 ">
            <Breadcrumb pageName="Reset your Password" />
            <div className="container mx-auto p-10 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-4">Email Verification</h2>
                <form onSubmit={handleSubmit} className="max-w-sm">
                    {error && <div className="text-red-600">{error}</div>}
                    {successMessage && <div className="text-green-600">{successMessage}</div>}
                    <div className="mb-5 w-90">
                        <label htmlFor="current-email" className="block text-gray-700 mb-5">
                            Enter your Email
                        </label>
                        <input
                            type="email"
                            id="current-email"
                            className="mb-5 w-full px-4 py-2 border rounded-md focus:outline-none focus:border-blue-500"
                            placeholder="Enter your email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="mb-5 inline-flex items-center justify-center rounded-md border border-primary py-4 px-10 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10 focus:outline-none focus:shadow-outline"
                    >
                        Submit
                    </button>
                    <Link to="/auth/signin">
                        <button className="mx-4 mb-5 inline-flex items-center justify-center rounded-md border border-black py-4 px-10 text-center font-medium text-black hover:bg-opacity-90 lg:px-8 xl:px-10 focus:outline-none focus:shadow-outline">
                            Cancel
                        </button>
                    </Link>
                </form>
            </div>
        </div>
    );
};

export default EmailVerif;
