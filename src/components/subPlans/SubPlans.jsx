import React, { useState } from 'react';
import '../payOption/payOption.css';

const SubPlans = ({ email, updatePaymentStatus, selectedOption, setSelectedOption, setSelectedPrice }) => {
    const [isActive, setIsActive] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [autoClickButton, setAutoClickButton] = useState(false);

    const options = [
        {
            text: 'Community - $300',
            price: 300000,
        },
        {
            text: 'Premium Plan - $2,000',
            price: 2000000,
        },
        {
            text: 'For Life - $10,000',
            price: 10000000,
        },
    ];

    const handleOptionClick = (option) => {
        setSelectedOption(option.text); // Update the selected option
        setSelectedPrice(option.price); // Update the selected price

        // Store the selected price in localStorage
        localStorage.setItem('selectedPrice', option.price);

        // Close the dropdown by setting isActive to false
        setIsActive(false);

        // Implement the rest of your logic, e.g., showing a modal or redirecting to the payment page
    };

    return (
        <>
            <div className="form mb-10">
                <div className="form-content">
                    <h2>Subscription Plan</h2>
                    <div className={`select-menu ${isActive ? 'active' : ''}`}>
                        <div className="select-btn" onClick={() => setIsActive(!isActive)}>
                            <span className="sBtn-text">{selectedOption}</span>
                            <i className="bx bx-chevron-down"></i>
                        </div>
                        <ul className="options">
                            {options.map((option, index) => (
                                <li className="option" key={index} onClick={() => handleOptionClick(option)}>
                                    <span className="option-text">{option.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SubPlans;
