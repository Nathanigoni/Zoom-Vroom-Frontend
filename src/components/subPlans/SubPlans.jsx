import React, { useState } from 'react';
import '../payOption/payOption.css';

const SubPlans = ({ email, updatePaymentStatus }) => {
    const [isActive, setIsActive] = useState(false);
    const [selectedOption, setSelectedOption] = useState({ text: 'Select subscription' }); // Set selectedOption as an object
    const [showModal, setShowModal] = useState(false);
    const [autoClickButton, setAutoClickButton] = useState(false);
    const options = [
        {
            text: 'Community - $300',
            price: 300000,
        },
        {
            text: 'Private Plan (1-on-1) - $2,000',
            price: 2000000,
        },
        {
            text: 'For Live subscription - $10,000',
            price: 10000000,
        },
    ];

    const handleOptionClick = (option) => {
        setSelectedOption(option); // Update the 'text' property of the selectedOption object

        // Store the selected price in localStorage
        localStorage.setItem('price', option.price);

        // Implement the rest of your logic, e.g., showing a modal or redirecting to the payment page
    };

    return (
        <>
            <div className="form mb-10">
                <div className="form-content">
                    <h2>Subscription Plan</h2>
                    <div className={`select-menu ${isActive ? 'active' : ''}`}>
                        <div className="select-btn" onClick={() => setIsActive(!isActive)}>
                            <span className="sBtn-text">{selectedOption.text}</span> {/* Render 'text' property of selectedOption */}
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
