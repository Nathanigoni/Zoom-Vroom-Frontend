import React, { useEffect } from "react";
import { usePaystackPayment } from "react-paystack";

// You can call this function anything
const onSuccess = (reference) => {
  // Implementation for whatever you want to do with reference and after success call.
  console.log(reference);
  console.log(reference.reference);

  // Assuming you have the user token and reference data
  const userToken = localStorage.getItem('userToken'); // Replace with your user token

  // Prepare the data to post to another API
  const postData = {
    reference: reference.reference,
    token: userToken
  };

  // Make a POST request to another API
  fetch('https://finclan-api.onrender.com/payment/membership', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Include any additional headers as needed
    },
    body: JSON.stringify(postData),
  })
    .then((response) => {
      if (response.ok) {
        console.log('Data posted successfully to another API');
      } else {
        console.error('Failed to post data to another API');
      }
    })
    .catch((error) => {
      console.error('Error posting data:', error);
    });

  localStorage.setItem('Payment Successful', reference.reference);
};


// You can call this function anything
const onClose = () => {
  // Implementation for whatever you want to do when the Paystack dialog is closed.
  console.log("closed");
};


const PaystackHook = (props) => {
  const publicKey = process.env.REACT_APP_PAYSTACK_PUBLIC_KEY;
  const config = {
    reference: new Date().getTime().toString(),
    email: props.email,
    currency: props.currency,
    amount: props.amount * 100, // Amount is in the country's lowest currency. E.g., Kobo, so 20000 kobo = N200
    publicKey,
  };
  const initializePayment = usePaystackPayment(config);

  useEffect(() => {
    // Add a small delay before clicking the button
    const delayClick = setTimeout(() => {
      const button = document.getElementById("paystackButton");
      if (button) {
        button.click();
      }
    }, 4000); // Adjust the delay as needed

    return () => clearTimeout(delayClick); // Clean up the timeout on unmount
  }, []);

  return (
    <div style={{ display: "none" }}>
      <button

        id="paystackButton"
        onClick={() => {
          initializePayment(onSuccess, onClose);
        }}
      >
        Click to purchase membership
      </button>
    </div>
  );
};

export default PaystackHook;
