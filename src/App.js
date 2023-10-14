import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Index from './pages/home/Index';
import Course from './pages/course/Course';
import Mentorship from './pages/mentorship/Mentorship';
// import './App.css'
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Login from './pages/login/Login';
import FinclanAffiliate from './pages/finclanAffiliate/FinclanAffiliate'
import Payment from './pages/paymenet/Payment';
import UsdtPay from './pages/usdtPay/UsdtPay';
import Profile from './pages/profile/Profile';
import Dashboard from './pages/dashboard/Dashboard'
import './tailwind.css';
// import React, { useEffect } from 'react';
import PaystackHook from './components/paystack/paystack';
import LoginForm from './components/form/LoginForm';
import { AuthProvider } from '../src/hooks/useAuth/AuthContext'; // Import the AuthProvider
import { LocalStorageProvider } from '../src/hooks/storageProvider/storageProvider';
import Subscribe from './pages/subscribe/Subscribe';


function App() {
  // useEffect(() => {
  //   window.scrollTo(0, 0);
  // }, []);

  return (
    <Router>
      {/* Wrap your application with AuthProvider */}
      <AuthProvider>
        <LocalStorageProvider>
          <Navbar />
          <Switch>
            <Route exact path="/" component={Index} />
            <Route path="/Course" component={Course} />
            <Route path="/Mentorship" component={Mentorship} />
            <Route path="/FinclanAffiliate" component={FinclanAffiliate} />
            <Route path="/signup" component={Login} />
            <Route path="/Payment" component={Payment} />
            <Route path="/UsdtPay" component={UsdtPay} />
            <Route path="/Profile" component={Profile} />
            <Route path="/Dashboard" component={Dashboard} />
            <Route path="/Email-Confirm" component={Subscribe}/>
            {/* <Route path="/PaystackHook" component={PaystackHook}/> */}
          </Switch>
          <Footer />
        </LocalStorageProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

