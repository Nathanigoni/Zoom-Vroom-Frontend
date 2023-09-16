// Import the necessary modules at the top
import React, { useEffect, useState } from 'react';

function ApiDetails({ accountNumber, bankCode, onAPIResponse }) {
    const [userName, setUserName] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (accountNumber && bankCode) {
                    // Step 1: Perform the POST request to submit account details
                    const postUrl = 'https://finclan-api.onrender.com/payment/submit_account_details';

                    const postResponse = await fetch(postUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            "account_number": accountNumber,
                            "bank_code": bankCode
                        }),
                    });

                    if (postResponse.ok) {
                        // Assuming the server returns a unique request identifier, you can extract it here.
                        const requestId = await postResponse.json().request_id;
                        console.log('Request ID:', requestId);
                        // Step 2: Now, perform the GET request to retrieve account_name using the requestId
                        const getUrl = `https://finclan-api.onrender.com/payment/get_account_name?request_id=${requestId}`;

                        const getResponse = await fetch(getUrl, {
                            method: 'GET',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                        });

                        if (getResponse.ok) {
                            const data = await getResponse.json();
                            console.log('API Response Data:', data);
                            const accountDetails = data.account_details;
                            const resolvedAccountNumber = accountDetails.account_number;

                            if (resolvedAccountNumber === accountNumber) {
                                const name = accountDetails.account_name;
                                setUserName(name);
                                onAPIResponse(name);
                            } else {
                                setError('Resolved account number does not match input.');
                            }
                        } else {
                            setError('API request failed with status ' + getResponse.status);
                            console.error('API request failed with status ' + getResponse.status);
                        }
                    } else {
                        setError('API request failed with status ' + postResponse.status);
                        console.error('API request failed with status ' + postResponse.status);
                    }
                }
            } catch (error) {
                setError('API request error: ' + error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [accountNumber, bankCode, onAPIResponse]);

    return (
        <div>
            {loading ? (
                <p>Loading...</p>
            ) : (
                error ? <p>Error: {error}</p> : <p>User Name: {userName}</p>
            )}
        </div>
    );
}

export default ApiDetails;
