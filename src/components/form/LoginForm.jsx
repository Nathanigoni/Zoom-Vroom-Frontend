import { useEffect, useState } from "react";
import PayOption from "../payOption/PayOption";
import "./login-form.css";


function LoginForm() {
    const [showSignUp, setShowSignUp] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isPasswordTooShort, setIsPasswordTooShort] = useState(false);

    // Add this useEffect hook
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

    function handleEmailChange(event) {
        setEmail(event.target.value);
    }

    function handlePasswordChange(event) {
        setPassword(event.target.value);
        setIsPasswordTooShort(event.target.value.length >= 1 && event.target.value.length < 8);
    }

    const isEmailValid = email.includes("@");
    const isPasswordValid = password.length >= 8;
    const isButtonDisabled = !isEmailValid || !isPasswordValid;

    const buttonStyle = {
        width: "100%",
        height: "100%",
        marginTop: "1.5rem",
        backgroundColor: isButtonDisabled ? "var(--bg-grey)" : "var(--button-brand)",
        cursor: isButtonDisabled ? "not-allowed" : "pointer",
    };

    const passwordFieldStyle = {
        border: isPasswordTooShort ? "1px solid red" : " ",
    }

    return (
        <section className="container__ forms">
            <div className={`form ${showSignUp ? "signup mt-20" : "login mt-0"}`}>
                <div className="form-content">
                    <h2>{showSignUp ? "Signup to Finclan." : "Login to Finclan."}</h2>
                    <form action="/profile">
                        <div className="input-container">
                            <p className="label_ pl-2">Email</p>
                            <div className="field input-field">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="input"
                                    value={email}
                                    onChange={handleEmailChange}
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

                        <div className="form-link field">
                            <button
                                type="submit"
                                style={buttonStyle}
                                disabled={isButtonDisabled}
                            >
                                {showSignUp ? "Signup" : "Login"}
                            </button>
                        </div>
                    </form>

                    <div className="form-link">
                        <span>
                            {showSignUp ? "Already have an account? " : "If you do not have an account, "}
                            <a href="#/" className="link signup-link" onClick={toggleForm}>
                                {showSignUp ? "Login" : "purchase"}
                            </a>
                            {showSignUp ? "" : " a finclan community plan "}
                        </span>
                    </div>
                </div>
            </div>

            {showSignUp && (
                <PayOption />
            )}
        </section>
    );

}

export default LoginForm;

