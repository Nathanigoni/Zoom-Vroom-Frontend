import React, { useState, useEffect } from 'react';
import usd from '../../assets/usd.png';
import crypt from '../../assets/cryp.png';
import './payOption.css';
import PopUp from '../popUp/PopUp';

const PayOption = ({ email, updatePaymentStatus }) => {
    const [isActive, setIsActive] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Select your payment method');
    const [showModal, setShowModal] = useState(false);
    const [autoClickButton, setAutoClickButton] = useState(false); // State to trigger auto-click
    const options = [
        {
            icon: usd,
            text: 'Naira',
        },
        {
            icon: crypt,
            text: 'Crypto USDT',
        },
    ];

    const price = localStorage.getItem('selectedPrice'); // Read the selected price from localStorage

    const handleOptionClick = (optionText) => {
        if (optionText === 'Finclan Affilate' || optionText === 'Naira') {
            setTimeout(() => {
                setShowModal(true);
                // Set autoClickButton to true after a delay of 3 seconds
                setTimeout(() => {
                    setAutoClickButton(true);
                }, 3000);
            }, 1500);
        } else {
            setTimeout(() => {
                setTimeout(() => {
                    window.location.href = '/usdtpay';
                }, 0);
            }, 0);
        }
    };

    return (
        <>
            <div className="form mb-10">
                <div className="form-content">
                    <h2>Payment</h2>
                    <p>Selected Price: ${price}</p> {/* Display the selected price from localStorage */}
                    <div className={`select-menu ${isActive ? 'active' : ''}`}>
                        <div className="select-btn" onClick={() => setIsActive(!isActive)}>
                            <span className="sBtn-text">{selectedOption}</span>
                            <i className="bx bx-chevron-down"></i>
                        </div>

                        <ul className="options">
                            {options.map((option, index) => (
                                <li className="option" key={index} onClick={() => handleOptionClick(option.text)}>
                                    <span className="option-text">{option.text}</span>
                                    <img src={option.icon} alt="" />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {showModal && (
                <PopUp updatePaymentStatus={updatePaymentStatus} email={email} price={price} popupType="signup" autoClickButton={autoClickButton} />
            )}
        </>
    );
};

export default PayOption;
