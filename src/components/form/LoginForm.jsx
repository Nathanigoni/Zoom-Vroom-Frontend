import React, { useEffect, useState } from "react";
import PayOption from "../payOption/PayOption";
import SubPlans from "../subPlans/SubPlans";
import "./login-form.css";
import { useHistory, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth/AuthContext';
import Alert from './../alert/Alert';
import Loader from './../loader/Loader';


function LoginForm({ onLoginSuccess }) {

    const [showSignUp, setShowSignUp] = useState(false);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [isPasswordTooShort, setIsPasswordTooShort] = useState(false);
    const [signupError, setSignupError] = useState(null);
    const [loginError, setLoginError] = useState(null);

    const history = useHistory();
    const location = useLocation();
    const { login } = useAuth();
    const [referralEmail, setReferralEmail] = useState('');

    const [alertType, setAlertType] = useState("");
    const [alertMessage, setAlertMessage] = useState("");
    const [showAlert, setShowAlert] = useState(false);

    const [showForm, setShowForm] = useState(true)
    const [isLoading, setIsLoading] = useState(false);

    const [selectedMembership, setSelectedMembership] = useState('Select One');

    useEffect(() => {
        setShowSignUp(true);
    }, []);

    function togglePasswordVisibility(event) {
        const pwFields = event.currentTarget.parentElement.parentElement.querySelectorAll(
            ".password"
        );
        pwFields.forEach((password) => {
            password.type = password.type === "password" ? "text" : "password";
        });
        event.currentTarget.classList.toggle("bx-hide");
        event.currentTarget.classList.toggle("bx-show");
    }

    function toggleForm(event) {
        event.preventDefault();
        setShowSignUp(!showSignUp);
    }

    function handleFullNameChange(event) {
        setFullName(event.target.value);
    }

    function handleEmailChange(event) {
        setEmail(event.target.value);
    }

    function handlePhoneNumberChange(event) {
        setPhoneNumber(event.target.value);
    }

    function handlePasswordChange(event) {
        setPassword(event.target.value);
        setIsPasswordTooShort(event.target.value.length >= 1 && event.target.value.length < 8);
    }

    const isEmailValid = email.includes("@");
    const isPasswordValid = password.length >= 8;
    const isButtonDisabled = !isEmailValid || !isPasswordValid || (showSignUp && fullName === ""); // Include fullName validation

    const buttonStyle = {
        width: "100%",
        height: "100%",
        marginTop: "1.5rem",
        backgroundColor: isButtonDisabled ? "var(--bg-grey)" : "var(--button-brand)",
        cursor: isButtonDisabled ? "not-allowed" : "pointer",
        // padding: "0.9rem 1.2rem !important",
    };

    const passwordFieldStyle = {
        border: isPasswordTooShort ? "1px solid red" : " ",
    };

    const actionButtonStyle = {
        marginTop: "1.5rem",
        backgroundColor: "var(--bg-grey)",
        cursor: "not-allowed",
        width: "100%",
        // padding: "0.9rem 1.2rem !important",
    };

    // Extract referral email from URL when the component mounts
    useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const referralParam = searchParams.get('ref');
        if (referralParam) {
            setReferralEmail(referralParam);
        }
    }, [location.search]);

    const [isActive, setIsActive] = useState(false);

    // Define the condition that determines whether the button should be enabled or disabled
    const isWithdrawEnabled = true; // You can set this condition based on your logic

    // Function to clear the selected option from localStorage
    const clearLocalStorage = () => {
        localStorage.removeItem('selectedMembershipOption');
    };

    // Add an event listener for beforeunload to clear localStorage
    useEffect(() => {
        window.addEventListener('beforeunload', clearLocalStorage);

        return () => {
            // Remove the event listener when the component unmounts
            window.removeEventListener('beforeunload', clearLocalStorage);
        };
    }, []);

    // Function to handle the selection of an optionz
    const handleOptionClick = (optionText) => {
        setSelectedMembership(optionText); // Update the selected option in the state
        localStorage.setItem('selectedMembershipOption', optionText); // Save selected option to localStorage
        setIsActive(false); // Close the options menu
    };


    const storedMembershipOption = localStorage.getItem('selectedMembershipOption');
    useEffect(() => {
        // Load the selected option from localStorage when the component mounts
        if (storedMembershipOption) {
            setSelectedMembership(storedMembershipOption);
        }
        // console.log(storedMembershipOption)
    }, []);

// Function to handle signup
async function handleSignup() {
    try {
        setIsLoading(true);
        setSignupError(null);
        setShowAlert(false);

        console.log('🟡 Starting signup process...');

        const signupData = {
            fullName,
            email: email.trim().toLowerCase(),
            phoneNumber,
            password,
        };

        if (storedMembershipOption === 'ZoomVroom Community') {
            signupData.membership_type = 'member';
            signupData.subscription = 'community_member';
        }
        else if (storedMembershipOption === 'ZoomVroom Affiliate') {
            signupData.membership_type = 'non_member';
        }

        if (referralEmail) {
            signupData.referrer_email = referralEmail;
        }

        console.log('📦 Signup data prepared');

        // Test different approaches
        console.log('🔍 Testing backend connectivity...');
        
        // First, test if we can reach the backend at all
        try {
            const healthResponse = await fetch('/api/actuator/health', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            console.log('🏥 Health check status:', healthResponse.status);
            
            if (healthResponse.ok) {
                const healthData = await healthResponse.json();
                console.log('✅ Backend is healthy:', healthData);
            } else {
                console.log('❌ Backend health check failed:', healthResponse.status);
            }
        } catch (healthError) {
            console.log('💥 Health check failed completely');
        }

        // Now try the actual signup
        console.log('🌐 Attempting signup...');
        const signupUrl = '/api/User/register';

        // Shorter timeout for testing
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
            console.log('⏰ Request timeout after 8 seconds');
            controller.abort();
        }, 8000);

        const startTime = Date.now();
        
        const response = await fetch(signupUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(signupData),
            signal: controller.signal
        });

        const endTime = Date.now();
        clearTimeout(timeoutId);
        
        console.log(`✅ Request completed in ${endTime - startTime}ms`);
        console.log('📨 Response status:', response.status);

        if (response.ok) {
            const responseData = await response.json();
            console.log('🎉 Signup successful:', responseData);
            
            setSignupError(null);
            setShowSignUp(false);
            setAlertType("success");
            setAlertMessage("Signup successful! Please login with your credentials.");
            setShowAlert(true);

            // Clear form
            setFullName("");
            setEmail("");
            setPhoneNumber("");
            setPassword("");

        } else {
            const errorText = await response.text();
            console.error('❌ Signup failed:', errorText);
            
            let errorMessage = "Signup failed. Please try again.";
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.message || errorMessage;
            } catch (e) {
                errorMessage = `Server error: ${response.status} - ${response.statusText}`;
            }
            
            setSignupError(errorMessage);
            setAlertType("error");
            setAlertMessage(errorMessage);
            setShowAlert(true);
        }
    } catch (error) {
        console.error('💥 Signup network error:', error);
        if (error.name === 'AbortError') {
            setSignupError('Backend is not responding. Please check if your services are running.');
            setAlertType("error");
            setAlertMessage("Backend server is not responding. Please check if your API Gateway and User Service are deployed and running.");
        } else {
            setSignupError('Network error: ' + error.message);
            setAlertType("error");
            setAlertMessage("Network error: " + error.message);
        }
        setShowAlert(true);
    } finally {
        console.log('🏁 Signup process finished');
        setIsLoading(false);
    }
}

// Function to handle login
async function handleLogin() {
    try {
        setIsLoading(true);
        setLoginError(null);
        setShowAlert(false);

        console.log('🟡 Starting login process...');

        const loginData = {
            email: email.trim().toLowerCase(),
            password,
        };

        console.log('📦 Login data:', { ...loginData, password: '***' });

        // Use local proxy
        const loginUrl = '/api/User/login';

        // Add timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        const response = await fetch(loginUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(loginData),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        console.log('✅ Response status:', response.status);

        if (response.ok) {
            const data = await response.json();
            console.log('🎉 Login successful:', data);

            // Save user data
            localStorage.setItem('user', JSON.stringify(data));
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('userId', data.id);
            localStorage.setItem('userEmail', data.email);
            localStorage.setItem('userFullName', data.fullName || '');

            // Update auth context
            login();
            
            setAlertType("success");
            setAlertMessage("Login successful! Redirecting...");
            setShowAlert(true);

            // Redirect
            setTimeout(() => {
                history.push('/dashboard');
            }, 1000);

        } else {
            const errorText = await response.text();
            console.error('❌ Login error:', errorText);
            
            let errorMessage = "Login failed. Please try again.";
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.message || errorMessage;
            } catch (e) {
                errorMessage = `Server error: ${response.status}`;
            }
            
            setLoginError(errorMessage);
            setAlertType("error");
            setAlertMessage(errorMessage);
            setShowAlert(true);
        }
    } catch (error) {
        console.error('💥 Login network error:', error);
        if (error.name === 'AbortError') {
            setLoginError('Request timed out. Server might be down.');
            setAlertType("error");
            setAlertMessage("Request timed out. Please try again later.");
        } else {
            setLoginError('Network error. Please check your connection.');
            setAlertType("error");
            setAlertMessage("Network error. Please check your connection.");
        }
        setShowAlert(true);
    } finally {
        console.log('🏁 Login process finished');
        setIsLoading(false);
    }
}



    return (
        <section className="container__ forms">
            {showForm && (
                <div className={`form ${showSignUp ? "signup" : "login"}`}>
                    <div className="form-content">
                        <h2>{showSignUp ? "Sign up to ZoomVroom." : "Login to ZoomVroom."}</h2>
                        <form onSubmit={(e) => e.preventDefault()}>
                            {showSignUp && (
                                <>
                                    <div className="input-container">
                                        <p className="label_ pl-2">Full Name</p>
                                        <div className="field input-field">
                                            <input
                                                type="text"
                                                placeholder="Enter your full name"
                                                className="input"
                                                value={fullName}
                                                onChange={handleFullNameChange}
                                                autoComplete="name"
                                            />
                                        </div>
                                    </div>

                                    <div className="input-container input-row">
                                        <div className="input-container-col">
                                            <p className="label_ pl-2">Email</p>
                                            <div className="field input-field">
                                                <input
                                                    type="email"
                                                    placeholder="Enter your email"
                                                    className="input"
                                                    value={email}
                                                    onChange={handleEmailChange}
                                                    autoComplete="email"
                                                />
                                            </div>
                                        </div>
                                        <div className="input-container-col">
                                            <p className="label_ pl-2">Phone Number</p>
                                            <div
                                                className={`field input-field`}
                                            // style={passwordFieldStyle}
                                            >
                                                <input
                                                    type="text"
                                                    placeholder="Enter your phone number"
                                                    className={`password`}
                                                    value={phoneNumber}
                                                    onChange={handlePhoneNumberChange}
                                                    autoComplete="tel"
                                                />

                                            </div>
                                            {/* {isPasswordTooShort && password.length > 0 && (
                                                <div className="error-message">
                                                    <p>Password must be at least 8 characters</p>
                                                </div>
                                            )} */}
                                        </div>
                                    </div>

                                    <div className="input-container" style={{ "height": "75px" }}>
                                        <p className="label_ pl-2">Password</p>
                                        <div
                                            className={`field input-field`} style={passwordFieldStyle}
                                        >
                                            <input
                                                type="password"
                                                placeholder="*************"
                                                className={`password`}
                                                value={password}
                                                onChange={handlePasswordChange}
                                                autoComplete="current-password"
                                            />
                                            <i
                                                className="bx bx-hide eye-icon"
                                                onClick={togglePasswordVisibility}
                                            ></i>
                                        </div>
                                        {isPasswordTooShort && password.length > 0 && (
                                            <div className="error-message">
                                                <p>Password must be at least 8 characters</p>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}

                            {showSignUp ? null : (
                                <>
                                    <div className="input-container">
                                        <p className="label_ pl-2">Email</p>
                                        <div className="field input-field">
                                            <input
                                                type="email"
                                                placeholder="Enter your email"
                                                className="input"
                                                value={email}
                                                onChange={handleEmailChange}
                                                autoComplete="email"
                                            />
                                        </div>
                                    </div>

                                    <div className="input-container">
                                        <p className="label_ pl-2">Password</p>
                                        <div
                                            className={`field input-field`} style={passwordFieldStyle}
                                        >
                                            <input
                                                type="password"
                                                placeholder="*************"
                                                className={`password`}
                                                value={password}
                                                onChange={handlePasswordChange}
                                                autoComplete="current-password"
                                            />
                                            <i
                                                className="bx bx-hide eye-icon"
                                                onClick={togglePasswordVisibility}
                                            ></i>
                                        </div>
                                        {isPasswordTooShort && password.length > 0 && (
                                            <div className="error-message">
                                                <p>Password must be at least 8 characters</p>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}


                            <div className="form-link">
                                {isLoading ? (
                                    <button
                                        type="button"
                                        style={actionButtonStyle}
                                    >
                                        <Loader />
                                    </button>
                                ) : (

                                    <button
                                        type="button"
                                        style={buttonStyle}
                                        disabled={isButtonDisabled}
                                        onClick={showSignUp ? handleSignup : handleLogin}
                                    >
                                        {showSignUp ? "Proceed" : "Login"}
                                    </button>
                                )}
                            </div>
                        </form>

                        <div className="form-link">
                            <span>
                                {showSignUp ? "Already have an account? " : "If you do not have an account click "}
                                <a href="#/" className="link signup-link" onClick={toggleForm}>
                                    {showSignUp ? "Login" : "here"}
                                </a>
                                {showSignUp ? "" : " to sign up."}
                            </span>
                            <br />
                            <a href="/Reset-Password">Forgot Password?</a>
                        </div>

                        {signupError && (
                            <div className="error-message">
                                <p>{signupError}</p>
                            </div>
                        )}

                        {loginError && (
                            <div className="error-message">
                                <p>{loginError}</p>
                            </div>
                        )}


                        {showAlert && <Alert type={alertType} message={alertMessage} />}
                    </div>

                </div>
            )}
        </section>
    );
}

export default LoginForm;