import React from 'react'
import discount from '../../assets/discount.png'
import { useState, useEffect } from "react";
import './discount.css'
import Button from '../../components/button/Button';
import { FaDiscord } from "react-icons/fa";


const Discount = () => {

    const [days, setDays] = useState(0);
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);

    function getTimeRemaining(endtime) {
        const t = Date.parse(endtime) - Date.now();
        const seconds = Math.floor((t / 1000) % 60);
        const minutes = Math.floor((t / 1000 / 60) % 60);
        const hours = Math.floor((t / (1000 * 60 * 60)) % 24);
        const days = Math.floor(t / (1000 * 60 * 60 * 24));
        return {
            total: t,
            days,
            hours,
            minutes,
            seconds
        };
    }

    useEffect(() => {
        const deadline = new Date(Date.now() + 1 * 20 * 60 * 60 * 1000);
        const interval = setInterval(() => {
            const t = getTimeRemaining(deadline);
            setDays(t.days);
            setHours(('0' + t.hours).slice(-2));
            setMinutes(('0' + t.minutes).slice(-2));
            setSeconds(('0' + t.seconds).slice(-2));
            if (t.total <= 0) {
                clearInterval(interval);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className='discount'>
            <img src={discount} alt="" />

            <div className='discount-info px-20'>
                <h1>10% off <br /> if  you pay after</h1>
                <div id="clockdiv">
                    {/* <div>
                        <span className="days">{days}</span>
                        <div className="smalltext">Days</div>
                    </div> */}
                    <div>
                        <span className="hours">{hours}</span>
                        <h2>:</h2>
                    </div>
                    <div>
                        <span className="minutes">{minutes}</span>
                        <h2>:</h2>
                    </div>
                    <div>
                        <span className="seconds">{seconds}</span>
                    </div>
                    <br />
                </div>
                <p>
                    Soon timer restarts, the price goes back to <br /> $500 so Hurry!
                </p>
                <Button link="https://bit.ly/finclan-discord" text="Join our discord group" icon={<FaDiscord />} style={{ backgroundColor: '#5865f2' }} />

            </div>

            


        </div>
    )
}

export default Discount;
