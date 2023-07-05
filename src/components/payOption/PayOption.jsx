import React, { useState } from 'react';
import usd from '../../assets/usd.png';
import crypt from '../../assets/cryp.png';
import './payOption.css';
import PopUp from '../popUp/PopUp';

const PayOption = () => {
    const [isActive, setIsActive] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Select your payment method');
    const [showModal, setShowModal] = useState(false);
    const options = [
        {
            icon: usd,
            text: 'FIAT',
        },
        {
            icon: crypt,
            text: 'Crypto USDT',
        },
        {
            text: 'Finclan Affilate',
        },
    ];

    const handleOptionClick = (optionText) => {
        if (optionText === 'Finclan Affilate' || optionText === 'FIAT') {
            setTimeout(() => {
                setShowModal(true);
                setTimeout(() => {
                    window.location.href = '/profile';
                }, 5000);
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
                                    {/* <i style={{ color: option.color }}></i>                                         */}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {showModal && (
                <PopUp />
            )}

        </>
    );
};

export default PayOption;
