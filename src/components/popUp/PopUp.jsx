import React from 'react'
import './popUp.css'
import graph from '../../assets/payment.png'
import PaystackHook from '../paystack/paystack'

const PopUp = () => {
    return (
        <>
            <div className="modal-overlay">
                    <div className="modal">
                        <img src={graph} alt="" />
                        <p>You are being redirected to <span>Paystack</span> to make payments</p>
                        {/* // This is the paystack hook - It accepts email address of the user,the amount to debit, and currency "NGN" or "USD" */}
                        <PaystackHook email="test@gmail.com" amount={200} currency="NGN" />;
                    </div>
                </div>
        </>
    )
}

export default PopUp
