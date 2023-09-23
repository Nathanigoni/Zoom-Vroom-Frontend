import React, { useState, useEffect } from "react"
import './withdrawDetails.css'
import { SearchBar } from './../bankResult/SearchBar';
import BankResult from "../bankResult/BankResult";
import WithdrawAmount from './../withdrawAmount/WithdrawAmount';
import ApiDetails from './../bankDetails/ApiDetails'
import AcctName from './../acctName/AcctName';

const WithdrawDetails = ({ clickAction, showSecondPopup }) => {

    const [isActive, setIsActive] = useState(false);
    const [selectedOption, setSelectedOption] = useState('Select your withdrawal method');
    const [showModal, setShowModal] = useState(false);
    const [showWithdrawPopup, setShowWithdrawPopup] = useState(false);

    const [isWithdrawDisabled, setIsWithdrawDisabled] = useState(true); // Initially disabled
    const [results, setResults] = useState([]);
    const [accountNumber, setAccountNumber] = useState("");
    const [userName, setUserName] = useState('');



    const [input, setInput] = useState("");

    const fetchData = (value) => {
        fetch("https://finclan-api.onrender.com/payment/bank_list")
            .then((response) => response.json())
            .then((json) => {
                const results = json.banks.data.filter((bank) => {
                    return (
                        value &&
                        bank &&
                        bank.name &&
                        bank.name.toLowerCase().includes(value.toLowerCase())
                    );
                });
                setResults(results);
            });
    };

    const handleChange = (value) => {
        setInput(value);
        fetchData(value);
    };

    // Define the condition that determines whether the button should be enabled or disabled
    const isWithdrawEnabled = true; // You can set this condition based on your logic

    const handleWithdrawClick = () => {
        // Handle the click event for the "Withdraw" button
        if (isWithdrawEnabled) {
            // Perform the withdrawal action here
            // If successful, you can disable the button again by calling setIsWithdrawDisabled(true)
            setIsWithdrawDisabled(true);
        }
    }
    // const closePopup = () => {
    //     setShowWithdrawPopup(!showWithdrawPopup);
    // };

    // const notClosePopup = (e) => {
    //     e.stopPropagation();
    // };




    // Function to handle the selection of an option
    const handleOptionClick = (optionText) => {
        setSelectedOption(optionText); // Update the selected option in the state
        localStorage.setItem('selectedWithdrawalOption', optionText); // Save selected option to localStorage
        setIsActive(false); // Close the options menu
    };




    // Function to handle changes in the account number input
    const handleAccountNumberChange = (e) => {
        const value = e.target.value;
        setAccountNumber(value);
        // Save the account number to localStorage whenever it changes
        localStorage.setItem('accountNumber', value);
    };

    useEffect(() => {
        const savedAccountNumber = localStorage.getItem('accountNumber');
        if (savedAccountNumber) {
            setAccountNumber(savedAccountNumber);
        }
    }, []);

    // Retrieve the selected bank code from localStorage
    const selectedBankCode = localStorage.getItem('selectedBankCode')

    const handleAPIResponse = (name) => {
        setUserName(name);
    };

    // Function to clear relevant items from localStorage
    const clearLocalStorage = () => {
        localStorage.removeItem('selectedWithdrawalOption');
        localStorage.removeItem('accountNumber'); // Clear the accountNumber
        // localStorage.removeItem(bankCode);
        // Add other relevant items you want to clear here
    };

    // Add an event listener for beforeunload to clear localStorage
    useEffect(() => {
        window.addEventListener('beforeunload', clearLocalStorage);

        return () => {
            // Remove the event listener when the component unmounts
            window.removeEventListener('beforeunload', clearLocalStorage);
        };
    }, []);

    return (
        <>

            <div className='popup withdraw-popup'>
                <i className="bx bx-arrow-back" onClick={clickAction}></i>
                <h3>Withdraw</h3>
                <div className='popup-content withdraw-popup-content'>
                    <div className='input-label'>
                        <p>Account number</p>
                        <input
                            type="text"
                            placeholder='Enter Account Number'
                            value={accountNumber}
                            onChange={handleAccountNumberChange} // Call the function on input change
                        />
                    </div>
                    <div className='input-wrapper input-label'>
                        <p>Bank name</p>
                        <BankResult results={results} setResults={setResults} />
                    </div>
                    <ApiDetails accountNumber={accountNumber} bankCode={selectedBankCode} onAPIResponse={handleAPIResponse} />
                    {/* <AcctName userName={userName} /> */}
                    <WithdrawAmount />
                    <div className='withdraw-button'>
                        <button className='withdraw-disable' onClick={handleWithdrawClick} disabled={!isWithdrawEnabled || isWithdrawDisabled}>Withdraw</button>
                    </div>
                </div>
            </div>

        </>
    )
}

export default WithdrawDetails;