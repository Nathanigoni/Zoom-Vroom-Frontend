import React, { useEffect, useState } from 'react';
import './popUp.css';
import graph from '../../assets/payment.png';
import PaystackHook from '../paystack/paystack';

const PopUp = ({ email, autoClickButton }) => {
    const [isVisible, setIsVisible] = useState(true);

    // This effect will automatically close the popup after 10 seconds
    useEffect(() => {
        if (autoClickButton) {
            // Automatically close the popup after 10 seconds
            const timeoutId = setTimeout(() => {
                setIsVisible(false);
            }, 10000); // 10 seconds in milliseconds

            // Clear the timeout if the component unmounts
            return () => clearTimeout(timeoutId);
        }
    }, [autoClickButton]);
    console.log(email)

    return (
        <>
            {isVisible && (
                <div className="modal-overlay">
                    <div className="modal">
                        <img src={graph} alt="" />
                        <p>You are being redirected to <span>Paystack</span> to make payments</p>
                        {/* dynamic email */}
                        <PaystackHook id="paystackButton" email={email} amount={200} currency="NGN" />
                        {/* <PaystackHook email="test@gmail.com" amount={200} currency="NGN" /> */}
                    </div>
                </div>
            )}
        </>
    );
};

export default PopUp;
