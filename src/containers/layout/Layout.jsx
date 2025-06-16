import React from 'react';
import Details from '../../components/details/Details'
import Referral from './../../components/referral/Referral';
import RecommendedTickets from '../../components/recommendedTicket/Recommended';


const Layout = () => {
    // console.log("Layout is rendering!");
    return(
        <>
            <Details/>
            <RecommendedTickets/>
            {/* <Referral/> */}
        </>
    );
}

export default Layout;