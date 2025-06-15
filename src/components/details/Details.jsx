import React, { useState, useEffect } from 'react';
import './details.css';
import ico1 from '../../assets/ico1.png';
import ico2 from '../../assets/ico2.png';
import ico3 from '../../assets/ico3.png';
import page from '../../assets/ArrowNext.svg';
import Withdraw from '../withdraw/Withdraw';
import WithdrawDetails from './../withdrawDetails/WithdrawDetails';

const Details = () => {
    const [showWithdrawPopup, setShowWithdrawPopup] = useState(false);
    const [showFirstPopup, setShowFirstPopup] = useState(true);
    const [showSecondPopup, setShowSecondPopup] = useState(false);
    const [showActive, setShowActive] = useState('');
    const [balance, setBalance] = useState(0);
    const [allTicket, setAllTicket] = useState(0);
    const [savedTicket, setSavedTicket] = useState(0);
    const [myTicket, setMyTicket] = useState(0);
    const [error, setError] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState({
        myTicket: false,
        allTicket: false,
        savedTicket: false
    });

    useEffect(() => {
        // Fetch myTicket count
        setLoading(prev => ({...prev, myTicket: true}));
        fetch('/api/my-tickets/count') // Replace with your actual API endpoint
            .then(response => response.json())
            .then(data => {
                setMyTicket(data.count);
                setLoading(prev => ({...prev, myTicket: false}));
            })
            .catch(err => {
                setError("Failed to load my tickets");
                setLoading(prev => ({...prev, myTicket: false}));
                console.error(err);
            });

        // Fetch allTicket count
        setLoading(prev => ({...prev, allTicket: true}));
        fetch('/api/all-tickets/count') // Replace with your actual API endpoint
            .then(response => response.json())
            .then(data => {
                setAllTicket(data.count);
                setLoading(prev => ({...prev, allTicket: false}));
            })
            .catch(err => {
                setError("Failed to load all tickets");
                setLoading(prev => ({...prev, allTicket: false}));
                console.error(err);
            });

        // Fetch savedTicket count
        setLoading(prev => ({...prev, savedTicket: true}));
        fetch('/api/saved-tickets/count') // Replace with your actual API endpoint
            .then(response => response.json())
            .then(data => {
                setSavedTicket(data.count);
                setLoading(prev => ({...prev, savedTicket: false}));
            })
            .catch(err => {
                setError("Failed to load saved tickets");
                setLoading(prev => ({...prev, savedTicket: false}));
                console.error(err);
            });
    }, []);

    const Item = [
        {
            title: 'My Ticket',
            description: loading.myTicket ? 'Loading...' : myTicket,
            img: ico3,
            icon: page,
        },
        {
            title: 'Buy Ticket',
            description: loading.allTicket ? 'Loading...' : allTicket,
            img: ico2,
            icon: page,
        },
        {
            title: 'Saved Tickets',
            description: loading.savedTicket ? 'Loading...' : savedTicket,
            img: ico1,
            button: 'Withdraw',
        },
    ];

    return (
        <>
            <div className='details-container'>
                <h1 className='details-heading'>Get Your Ticket</h1>
                {error && <div className="error-message">{error}</div>}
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
                                {value.icon && <img src={value.icon} alt="" />}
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

        </>
    );
}

export default Details;