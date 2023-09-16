import React from 'react';
import './affiliate.css'
import affiliate from '../../assets/affiliate.png'
import Button from './../../components/button/Button';

const Affiliate = () =>{
    return(
        <div className="affiliate-conatiner">
            <div className="affiliate-box">
                <img alt="" src={affiliate} />
                <h3 className="big">Finclan affiliate program</h3>
                <p>When you sign up, you will get a special link that you can share with your audience. if <br />someone purchases a community spot or buys a course through that link, you will get 20%. <br /> in order to get paid please input your account number below.</p>
                <Button link="/usdtpay" text="Join" />
            </div>
        </div>
    );
}

export default Affiliate;