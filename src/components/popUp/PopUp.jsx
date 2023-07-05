import React from 'react'
import './popUp.css'
import graph from '../../assets/payment.png'

const PopUp = () => {
    return (
        <>
            <div className="modal-overlay">
                    <div className="modal">
                        <img src={graph} alt="" />
                        <p>You are being redirected to <span>Paystack</span> to make payments</p>
                    </div>
                </div>
        </>
    )
}

export default PopUp
