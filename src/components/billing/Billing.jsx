import React, { useState } from 'react'
import './billing.css'

const address = window.innerWidth < 768 ? 'bc1qxy2kgdygjrsqtzq...' : 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh';

const Info = [
    {
        label: "",
        title: "Community",
        details: "Finance",
        details2: "",
    },
    {
        label: "",
        title: "Payment Method",
        details: "Paystack",
        details2: "",
    },
    {
        label: "Bant Account Number",
        label2: "Bank Name",
        title: "Affiliate account number",
        details: "1234567890",
        details2: " UBA",
    },
    {
        label: "Wallet Address",
        title: "Affiliate account number",
        details: address,
        details2: "",
    }
];

const Billing = () => {
    const [showEditPopup, setShowEditPopup] = useState(false);
    const [editedDetails, setEditedDetails] = useState('');
    const [editedDetails2, setEditedDetails2] = useState('');
    const [editedIndex, setEditedIndex] = useState(-1);

    const handleEditClick = (index) => {
        if (Info[index].title ===  'Community' || Info[index].title ===  'Payment Method') {
            // Disable the button if editing the Name field
            const editButton = document.getElementById(`edit-button-${index}`);
            editButton.disabled = true;
        } else {
            // Show the edit popup for other fields
            setEditedIndex(index);
            setEditedDetails(Info[index].details);
            setEditedDetails2(Info[index].details2 || '');
            setShowEditPopup(true);
        }
    };

    const handleSaveClick = () => {
        // Update the detail with the new value
        const updatedInfo = [...Info];
        updatedInfo[editedIndex].details = editedDetails;
        if (Info[editedIndex].details2) {
            updatedInfo[editedIndex].details2 = editedDetails2;
        }

        // Save the updated info and hide the popup
        setShowEditPopup(false);
        // setInfo(updatedInfo);
    };

    const handleDiscardClick = () => {
        setShowEditPopup(false);
        setEditedDetails('');
        setEditedDetails2('');
        setEditedIndex(-1);
    };
    return (
        <>

            <div className='account-container billing-container'>
                <div className='account-box'>
                    <h3 className='big'>Billing</h3>
                    <div className='account-details'>
                        {Info.map((personal, index) => (
                            <div key={index} className='details billing-unClick'>
                                <div className='details-title'>
                                    <p className=''>{personal.title}</p>
                                </div>
                                <div className='details-info'>
                                    <p>{personal.details}{personal.details2}</p>
                                    <button id={`edit-button-${index}`} onClick={() => handleEditClick(index)}>
                                        Edit
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {showEditPopup && (
                <div className='edit-popup'>
                    <div className='edit-popup-content'>
                        <h4>{Info[editedIndex].title}</h4>
                        <div className='edit-popup-input'>
                            <div className='input-label'>
                                <p>{Info[editedIndex].label}</p>

                                <input
                                    type='text'
                                    value={editedDetails}
                                    onChange={(e) => setEditedDetails(e.target.value)}
                                />
                            </div>
                            <div className='input-label' style={{ display: Info[editedIndex].details2.length > 0 ? 'flex' : 'none' }}>
                                <p>{Info[editedIndex].label2}</p>

                                <input
                                    type='text'
                                    value={editedDetails2}
                                    onChange={(e) => setEditedDetails2(e.target.value)}
                                />
                            </div>


                        </div>
                        <div className='edit-popup-button'>
                            <button className='discard' onClick={handleDiscardClick}>Discard</button>
                            <button onClick={handleSaveClick}>Save</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};



export default Billing
