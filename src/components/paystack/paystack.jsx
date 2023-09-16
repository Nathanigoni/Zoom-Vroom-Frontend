import React from "react";

import { usePaystackPayment } from "react-paystack";

// you can call this function anything
const onSuccess = (reference) => {
  // Implementation for whatever you want to do with reference and after success call.
  console.log(reference);
  console.log(reference.reference)
};

// you can call this function anything
const onClose = () => {
  // implementation for  whatever you want to do when the Paystack dialog closed.
  console.log("closed");
};

const PaystackHook = (props) => {
  const publicKey = process.env.REACT_APP_PAYSTACK_PUBLIC_KEY;
  const config = {
    reference: new Date().getTime().toString(),
    email: props.email,
    currency: props.currency,
    amount: props.amount * 100, //Amount is in the country's lowest currency. E.g Kobo, so 20000 kobo = N200
    publicKey,
  };
  const initializePayment = usePaystackPayment(config);
  return (
    <div>
      <button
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
