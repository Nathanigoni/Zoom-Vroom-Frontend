import React, { useState, useEffect } from 'react';
import './details.css';
import ico1 from '../../assets/ico1.png';
import ico2 from '../../assets/ico2.png';
import ico3 from '../../assets/ico3.png';
import page from '../../assets/ArrowNext.svg';
import Withdraw from '../withdraw/Withdraw';
import WithdrawDetails from './../withdrawDetails/WithdrawDetails';
import { useHistory } from 'react-router-dom';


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

    const history = useHistory();

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        const token = localStorage.getItem("authToken");

        // My & Saved Tickets (combined)
        setLoading(prev => ({ ...prev, myTicket: true, savedTicket: true }));
        fetch(`https://zoom-vroom-backend-api-gateway.onrender.com/tickets/user/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        })
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    const confirmedTickets = data.filter(ticket => ticket.status !== "SAVED").length;
                    const savedTickets = data.filter(ticket => ticket.status === "SAVED").length;

                    setMyTicket(confirmedTickets);
                    setSavedTicket(savedTickets);
                }
            })
            .catch(err => {
                setError("Failed to load my tickets");
                console.error(err);
            })
            .finally(() => {
                setLoading(prev => ({
                    ...prev,
                    myTicket: false,
                    savedTicket: false,
                }));
            });

        // All Tickets
        setLoading(prev => ({ ...prev, allTicket: true }));
        fetch('https://zoom-vroom-backend-api-gateway.onrender.com/tickets/all', {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        })
            .then(res => res.json())
            .then(data => {
                const count = Array.isArray(data) ? data.filter(ticket => ticket.ticketId).length : 0;
                setAllTicket(count);
            })
            .catch(err => {
                setError("Failed to load all tickets");
                console.error(err);
            })
            .finally(() => {
                setLoading(prev => ({ ...prev, allTicket: false }));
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
                        <div key={key} onClick={() => {
                            if (value.title === 'My Ticket') {
                                history.push('/my-tickets');
                            } else if (value.title === 'Buy Ticket') {
                                history.push('/buy-ticket');
                            } else if (value.button === 'Withdraw') {
                                setShowWithdrawPopup(true);
                            }
                        }} className="layout">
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
            </div >

        </>
    );
}

export default Details;