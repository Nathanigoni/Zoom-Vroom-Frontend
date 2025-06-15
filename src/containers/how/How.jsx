import React, { useState } from 'react';
import './how.css'; // You'll need to create this CSS file or merge the styles into your existing CSS
import Img from '../../assets/Group 340.png'

const How = () => {
    const [activeTab, setActiveTab] = useState('gifters');

    const toggleActiveTab = (tab) => {
        setActiveTab(tab);
    };

    return (
        <section className="gifting" id="gifting">
            <div className="gifting-container">
                {/* <div className="gifting-select">
                    <div
                        id="gifters-tab"
                        className={activeTab === 'gifters' ? 'gifting-active' : ''}
                        onClick={() => toggleActiveTab('gifters')}
                    >
                        For Gifters
                    </div>
                    <div
                        id="vendors-tab"
                        className={activeTab === 'vendors' ? 'gifting-active' : ''}
                        onClick={() => toggleActiveTab('vendors')}
                    >
                        For Vendors
                    </div>
                </div> */}

                <div className="gifting-category">
                    <div className="gifters" id="gifters-section">
                        <div>
                            <h1>Ready to Book Your Next Trip?</h1>
                            <p className="gifters-p">
                                Our ticketing platform makes it fast and easy to secure your seat. <br />
                                Sign up, choose your ride, and get all the trip details instantly.
                            </p>
                            <b className="gifters-pb">
                                Book Cars, Buses, or Trains — <br /> Everything in One Place
                            </b>

                            <div className="gifters-content">
                                <div className="gifters-content-container">
                                    <div className="gifters-content-num">1</div>
                                    <div className="gifters-content-details">
                                        <b>Create Your Account</b>
                                        <p>
                                            Sign up or log in to manage your trips and view your ticket history anytime.
                                        </p>
                                    </div>
                                </div>

                                <div className="gifters-content-container">
                                    <div className="gifters-content-num">2</div>
                                    <div className="gifters-content-details">
                                        <b>Book a Ticket</b>
                                        <p>
                                            Choose your vehicle, select a time, and confirm your trip. Seat numbers included for trains.
                                        </p>
                                    </div>
                                </div>

                                <div className="gifters-content-container">
                                    <div className="gifters-content-num">3</div>
                                    <div className="gifters-content-details">
                                        <b>Manage Your Tickets</b>
                                        <p>
                                            View, cancel (if eligible), and track all your current and past tickets — with real-time updates.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <img src={Img} alt="Gifters illustration" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default How;