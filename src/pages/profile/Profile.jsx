import React, { useState, useEffect } from 'react';
import Account from '../../components/account/Account';
import Billing from '../../components/billing/Billing';
import './profile.css';
import Alert from './../../components/alert/Alert';
import LoginForm from './../../components/form/LoginForm';

const Profile = () => {
    const [showLoginSuccessAlert, setShowLoginSuccessAlert] = useState(false);

    // Use useEffect to set showLoginSuccessAlert to true when the component mounts
    useEffect(() => {
        setShowLoginSuccessAlert(false);
    }, []);

    // Callback function to handle login success
    const handleLoginSuccess = () => {
        setShowLoginSuccessAlert(true);
    };

    return (
        <>
            <div className='profile-container'>
                <Account />
                <Billing />
            </div>

            {/* Conditionally render the Alert component when login is successful */}
            {showLoginSuccessAlert && (
                <Alert type="success" message="Login successful" />
            )}

            <LoginForm onLoginSuccess={handleLoginSuccess} />
        </>
    );
}

export default Profile;
