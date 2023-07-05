import React, { useState } from 'react';
import './account.css';

const Info = [
    {
        label: 'First name',
        label2: 'Surname',
        title: 'Name',
        details: 'John',
        details2: ' James'
    },
    {
        label: '',
        title: 'Email',
        details: 'John@gmail.com',
        details2: ''

    },
    {
        label: 'Password',
        title: 'Password',
        details: '***********',
        details2: ''
    },
];

const Account = () => {
    const [showEditPopup, setShowEditPopup] = useState(false);
    const [editedDetails, setEditedDetails] = useState('');
    const [editedDetails2, setEditedDetails2] = useState('');
    const [editedIndex, setEditedIndex] = useState(-1);
    const [showDeletePopup, setShowDeletePopup] = useState(false);

    const handleEditClick = (index) => {
        if (Info[index].title === 'Email') {
            // Disable the button if editing the Email field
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

    const handleDeleteClick = () => {
        setShowDeletePopup(true);
    };

    const handleDeleteConfirm = () => {
        window.location.href = '/login';
        setShowDeletePopup(true);
    };

    const handleDeleteCancel = () => {
        setShowDeletePopup(false);
    };


    return (
        <>
            <div className='account-container'>
                <h1 className='account-heading'>Profile</h1>
                <div className='account-box'>
                    <h3 className='big'>Account</h3>
                    <div className='account-details'>
                        {Info.map((personal, index) => (
                            <div key={index} className='details account-unClick'>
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
                    <button className='warning' onClick={() => setShowDeletePopup(true)}>Delete my account</button>
                </div>
            </div>
            {showDeletePopup && (
                <div className='popup-container'>
                    <div className='popup popup-p'>
                        <p>Are you sure you want to delete your Finclan community account? you will not have access to our resources after this.</p>
                        <div className='popup-buttons'>
                            <button onClick={handleDeleteConfirm}>Continue</button>
                            <button onClick={handleDeleteCancel}>Go Back</button>
                        </div>
                    </div>
                </div>
            )}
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

export default Account;
