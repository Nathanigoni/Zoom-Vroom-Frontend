import React, { useEffect, useState } from 'react';
import Account from '../../components/account/Account';
import Billing from '../../components/billing/Billing';
import './profile.css';
import { useAuth } from '../../hooks/useAuth/AuthContext';
import { useHistory } from 'react-router-dom';

const Profile = () => {
    const history = useHistory();
    const { user } = useAuth();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const authToken = localStorage.getItem('authToken');
        if (!user && !authToken) {
            history.push('/signup');
        } else {
            setIsChecking(false);
        }
    }, [user, history]);

    if (isChecking) {
        return <div>Loading...</div>;
    }

    return (
        <div className='profile-container'>
            <Account />
            <Billing />
        </div>
    );
}

export default Profile;