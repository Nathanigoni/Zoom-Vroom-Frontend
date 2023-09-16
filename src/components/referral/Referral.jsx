import React, { useState } from 'react';
import './referral.css'
import Button from '../button/Button';
import { MdOutlineContentCopy, MdCheck } from 'react-icons/md';


const Referral = () => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText('https://www.figma.com/proto/luD2fHIRzg7Z97EInrbczL/https%3A%2F%2Fsplendouraustin.com?page-id=233%3A24077&node-id=213%3A5793&scaling=scale-down-width&starting-point-node-id=249%3A25160');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    


    // const address = window.innerWidth < 768 ? 'bc1qxy2kgdygjrsqtzq...' : 'https://www.figma.com/proto/luD2fHIRzg7Z97EInrbczL/https%3A%2F%2Fsplendouraustin.com?page-id=233%3A24077&node-id=213%3A5793&scaling=scale-down-width&starting-point-node-id=249%3A25160';

    return (
        <>
            <div className='referral-container'>
                <div className='referral-box'>
                    <h3 className='big'>Links</h3>
                    <p>Share your links to earn commision</p>
                    <div className='link-input'>
                        <input type="text" placeholder='https://www.figma.com/proto/luD2fHIRzg7Z97EInrbczL/https%3A%2F%2Fsplendouraustin.com?page-id=233%3A24077&node-id=213%3A5793&scaling=scale-down-width&starting-point-node-id=249%3A25160' />
                        {/* <Button text={"Copy link"}/> */}
                        <button className='' onClick={handleCopy}>
                            {copied ? 'Copied!' : "Copy link"}
                            {copied ? <MdCheck /> : <MdOutlineContentCopy />}
                        </button>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Referral;