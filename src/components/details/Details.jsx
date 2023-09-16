import React, { useState } from 'react';
import './details.css';
import ico1 from '../../assets/ico1.png';
import ico2 from '../../assets/ico2.png';
import ico3 from '../../assets/ico3.png';
import Withdraw from '../withdraw/Withdraw';
import WithdrawDetails from './../withdrawDetails/WithdrawDetails';

const Details = () => {
    const [showWithdrawPopup, setShowWithdrawPopup] = useState(false);
    const [showFirstPopup, setShowFirstPopup] = useState(true);
    const [showSecondPopup, setShowSecondPopup] = useState(false);
    const [showActive, setShowActive] = useState('')

    const Item = [
        {
            title: 'Balance',
            description: '$40',
            img: ico3,
            total: 'Total: $100'
        },
        {
            title: 'Referrals',
            description: 1000,
            img: ico2,
            total: 'Total: $100'
        },
        {
            title: 'Withdrawals',
            description: 55,
            img: ico1,
            button: 'Withdraw' // Added a 'button' property for the third div
        },
    ];

    // Function to handle the "bx-arrow-back" click
    const handleBackClick = () => {
        localStorage.removeItem('selectedWithdrawalOption'); // Remove selected option from localStorage
        setShowWithdrawPopup(false); // Close the popup
        setShowSecondPopup(false);
        setShowFirstPopup(true);
    };

    const handleContinue = () => {
        // Hide the first popup and show the second popup
        setShowWithdrawPopup(false);
        setShowSecondPopup(true);
        // setShowActive('popup-enter-active')
    };

    const handleSecondBackClick = () => {
        setShowWithdrawPopup(true);
        setShowSecondPopup(false);
    }

    return (
        <>
            <div className='details-container'>
                <h1 className='details-heading'>Finclan Affiliate</h1>
                <div className='details-box'>
                    {Item.map((value, key) => (
                        <div key={key} className="layout">
                            <div className='layout-gradient'></div>
                            <div className="layout-details">
                                <div className="layout-details-box">
                                    <p>{value.title}</p>
                                    <h4 className="big">{value.description}</h4>
                                </div>
                                <div className='layout-img' style={{ background: `url(${value.img})`, backgroundSize: "contain", backgroundPositionX: "100%", backgroundPositionY: "0", backgroundRepeat: "no-repeat" }}></div>
                            </div>
                            <div className='layout-total'>
                                <p>{value.total}</p>
                                {value.button && (
                                    <button
                                        className='layout-button'
                                        onClick={() => {
                                            setShowWithdrawPopup(true);
                                        }}
                                    >
                                        {value.button}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {showWithdrawPopup && (
                <div className={`popup-container dashboard-popup-container`}>
                    <Withdraw continueAction={handleContinue} clickAction={handleBackClick} />
                </div>
            )}
            {showSecondPopup && (
                <div className={`popup-container dashboard-popup-container`}>
                    <WithdrawDetails clickAction={handleSecondBackClick} />
                </div>
            )}
            {/* {showWithdrawPopup && (
                <div className={`popup-container ${showAnimation} ${showFirstPopup ? "popup-enter-from-left" : "popup-enter-to-right"}`}>
                    <Withdraw continueAction={handleContinue} clickAction={handleBackClick} />
                </div>
            )}
            {showSecondPopup && (
                <div className={`popup-container ${showAnimation} ${showSecondPopup ? "popup-enter-from-right" : ""}`}>
                    <WithdrawDetails clickAction={handleSecondBackClick} />
                </div>
            )} */}

            {/* {showWithdrawPopup && <Withdraw continueAction={handleContinue} showFirstPopup={showFirstPopup} clickAction={handleBackClick} />}
            {showSecondPopup && <WithdrawDetails showSecondPopup={showSecondPopup} clickAction={handleBackClick} />} */}
        </>
    );
}

export default Details;
