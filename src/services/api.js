// Function to handle signup
async function handleSignup() {
    try {
        setIsLoading(true);
        setSignupError(null);
        setShowAlert(false);

        const signupData = {
            fullName,
            email,
            phoneNumber,
            password,
        };

        if (storedMembershipOption === 'ZoomVroom Community') {
            signupData.membership_type = 'member';
            signupData.subscription = 'community_member';
        }
        else if (storedMembershipOption === 'ZoomVroom Affiliate') {
            signupData.membership_type = 'non_member';
            delete signupData.fullName;
            delete signupData.subscription;
        }

        if (referralEmail) {
            signupData.referrer_email = referralEmail;
        }

        // Use a more reliable CORS proxy
        const signupUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent('https://zoomvroom-api-gateway.onrender.com/User/register')}`;

        console.log('Sending signup request to:', signupUrl);
        console.log('Signup data:', { ...signupData, password: '***' }); // Hide password in logs

        const response = await fetch(signupUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(signupData),
        });

        console.log('Signup response status:', response.status);

        if (response.ok) {
            const responseData = await response.json();
            console.log('Signup successful:', responseData);
            
            setSignupError(null);
            setShowSignUp(false); // Switch to login form
            setAlertType("success");
            setAlertMessage("Signup successful! Please login with your credentials.");
            setShowAlert(true);

            // Clear form and hide alert after success
            setTimeout(() => {
                setShowAlert(false);
                setFullName("");
                setEmail("");
                setPhoneNumber("");
                setPassword("");
            }, 5000);
        }
        else {
            const errorText = await response.text();
            console.error('Signup error response:', errorText);
            
            let errorMessage = "An error occurred while signing up.";
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.message || errorMessage;
            } catch (e) {
                // If response is not JSON, use the status text
                errorMessage = response.statusText || errorMessage;
            }
            
            setSignupError(errorMessage);
            setAlertType("error");
            setAlertMessage(errorMessage);
            setShowAlert(true);
        }
    } catch (error) {
        console.error('Signup network error:', error);
        setSignupError('Network error. Please check your connection.');
        setAlertType("error");
        setAlertMessage("Network error. Please check your connection.");
        setShowAlert(true);
    } finally {
        setIsLoading(false);
    }
}

// Function to handle login
async function handleLogin() {
    try {
        setIsLoading(true);
        setLoginError(null);
        setShowAlert(false);

        const loginData = {
            email,
            password,
        };

        // Use a more reliable CORS proxy
        const loginUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent('https://zoomvroom-api-gateway.onrender.com/User/login')}`;

        console.log('Sending login request to:', loginUrl);
        console.log('Login data:', { ...loginData, password: '***' }); // Hide password in logs

        const response = await fetch(loginUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(loginData),
        });

        console.log('Login response status:', response.status);

        if (response.ok) {
            const data = await response.json();
            console.log('Login successful:', data);

            // Save user data to localStorage
            localStorage.setItem('user', JSON.stringify(data));
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('userId', data.id);
            localStorage.setItem('userEmail', data.email);
            localStorage.setItem('userFullName', data.fullName || '');

            // Update auth context
            login(data);
            
            setAlertType("success");
            setAlertMessage("Login successful! Redirecting...");
            setShowAlert(true);

            // Redirect after successful login
            setTimeout(() => {
                history.push('/dashboard');
            }, 1500);

        } else {
            const errorText = await response.text();
            console.error('Login error response:', errorText);
            
            let errorMessage = "An error occurred while logging in.";
            try {
                const errorData = JSON.parse(errorText);
                errorMessage = errorData.message || errorMessage;
            } catch (e) {
                errorMessage = response.statusText || errorMessage;
            }
            
            setLoginError(errorMessage);
            
            // Handle specific error cases
            let alertMessage = errorMessage;
            if (errorMessage.toLowerCase().includes('password')) {
                alertMessage = "Invalid password.";
            } else if (errorMessage.toLowerCase().includes('email') || errorMessage.toLowerCase().includes('not found')) {
                alertMessage = "Email not found.";
            } else if (errorMessage.toLowerCase().includes('payment')) {
                alertMessage = "Please complete payment first.";
            }

            setAlertType("error");
            setAlertMessage(alertMessage);
            setShowAlert(true);
        }
    } catch (error) {
        console.error('Login network error:', error);
        setLoginError('Network error. Please check your connection.');
        setAlertType("error");
        setAlertMessage("Network error. Please check your connection.");
        setShowAlert(true);
    } finally {
        setIsLoading(false);
    }
}