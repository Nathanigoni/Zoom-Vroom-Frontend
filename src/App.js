import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Index from './pages/home/Index';
import Course from './pages/course/Course';
import Mentorship from './pages/mentorship/Mentorship';
// import './App.css'
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';
import Login from './pages/login/Login';
import payment from './pages/paymenet/Payment';
import usdtPay from './pages/usdtPay/UsdtPay';
import Profile from './pages/profile/Profile';
import './tailwind.css';
// import React, { useEffect } from 'react';


function App() {
  // useEffect(() => {
  //   window.scrollTo(0, 0);
  // }, []);

  return (
    <Router>
      <Navbar/>
      <Switch>
        <Route exact path="/" component={Index}/>
        <Route path="/Course" component={Course} />
        <Route path="/Mentorship" component={Mentorship} />
        <Route path="/Login" component={Login} />
        <Route path="/Payment" component={payment} />
        <Route path="/UsdtPay" component={usdtPay} />
        <Route path="/Profile" component={Profile} />
      </Switch>
      <Footer/>
    </Router>
  );
}

export default App;