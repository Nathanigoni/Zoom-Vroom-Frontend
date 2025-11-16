// import React, { useEffect, useState } from 'react';
// import Layout from './../../containers/layout/Layout';
// import './dashboard.css'
// import { useAuth } from '../../hooks/useAuth/AuthContext';
// import { useHistory } from 'react-router-dom';

// const Dashboard = () => {
//     const { user } = useAuth();
//     const history = useHistory();
//     const [isChecking, setIsChecking] = useState(true);

//     useEffect(() => {
//         const authToken = localStorage.getItem('authToken');
//         if (!user && !authToken) {
//             history.push('/signup');
//         } else {
//             setIsChecking(false);
//         }
//     }, [user, history]);

//     if (isChecking) {
//         return <div>Loading...</div>; // Or a loading spinner
//     }

//     return (
//         <div className='dashboard-container'>
//             <Layout />
//         </div>
//     );
// }

// export default Dashboard;

import React, { useEffect } from 'react';
import Layout from './../../containers/layout/Layout';
import './dashboard.css';
import { useAuth } from '../../hooks/useAuth/AuthContext';
import { useHistory } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const history = useHistory();

    useEffect(() => {
        if (!user) {
            const authToken = localStorage.getItem('authToken');
            console.log(authToken)
            if (!authToken) {
                // Redirect to /signup if not authenticated
                history.push('/signup');
            }
        }
    }, [user, history]);

    // If you're in the process of redirecting, return null to prevent rendering
    if (!user) {
        console.log("NotUser");
        return null;
    }

    // If the user is authenticated, render the Layout component
    console.log("IsUser");
    return (
        <div className='dashboard-container'>
            <Layout />
        </div>
    );
}

export default Dashboard;