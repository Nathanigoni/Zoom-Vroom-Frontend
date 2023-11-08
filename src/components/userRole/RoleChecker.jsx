import React from 'react';
import { useAuth } from '../../hooks/useAuth/AuthContext';

function RoleChecker() {
    const { userRole } = useAuth();

    React.useEffect(() => {
        // console.log('userRole:', userRole);
    }, [userRole]);

    return null; // This component doesn't render anything; it's just for checking the role.
}

export default RoleChecker;
