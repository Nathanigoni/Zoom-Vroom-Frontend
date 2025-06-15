import React, { useState } from 'react';
import { FaDiscord } from "react-icons/fa";
import './header.css'
import bannerImage from "../../assets/banner.png";
import Button from '../../components/button/Button';
// import { Apple, Play } from 'react-feather';
import Mockup1 from '../../assets/Mockup1.png';
import { Apple, GooglePlay } from 'iconsax-reactjs';

const Header = () => {
    const [loaded, setLoaded] = useState(false);

    const handleImageLoad = () => {
        setLoaded(true);
    }

    return (
        <>
            <div className="header-container">
                <main className="main-content">
                    <div className="content-wrapper">
                        <div className="heading">
                            <h1>
                                GET YOUR<br />
                                <span className="">TICKETS</span>
                            </h1>
                        </div>

                        <div className="banner-box">
                            <div className="text-section">
                                <p>
                                    We have the largest selection of unique tours.<br />
                                    Try our easy and quick tour selection for any<br />
                                    request. 24-hour support is always happy<br />
                                    to answer all your questions.
                                </p>

                                <button className="primary-button">Get Started</button>

                                <div className="mobile-app">
                                    <p>
                                        The mobile app<br />
                                        is available now
                                    </p>
                                    <div className="app-icons">
                                        <button className="icon-button">
                                            <Apple variant='Bold' size="26" color="#000"/>
                                        </button>
                                        <button className="icon-button">
                                            <GooglePlay variant='Bold' size="26" color="#000"/>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <img className="mockup-img" src={Mockup1} alt="" />
                        </div>
                    </div>
                </main>
            </div>
        </>
    )
}

export default Header;
