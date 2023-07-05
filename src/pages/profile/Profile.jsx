import React from 'react'
import Account from '../../components/account/Account'
import Billing from '../../components/billing/Billing'
import './profile.css'

const Profile = () => {
    return (
        <>
            <div className='profile-container'>
                <Account />
                <Billing />
            </div>
        </>
    )
}

export default Profile
