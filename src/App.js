import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth/AuthContext';
import { LocalStorageProvider } from './hooks/storageProvider/storageProvider';

// Pages
import Index from './pages/home/Index';
import Login from './pages/login/Login';
import Payment from './pages/paymenet/Payment';
import UsdtPay from './pages/usdtPay/UsdtPay';
import Profile from './pages/profile/Profile';
import Dashboard from './pages/dashboard/Dashboard';
import Subscribe from './pages/subscribe/Subscribe';
import ResetPassword from './components/resetPassword/ResetPassword';
import NewPassword from './components/newPassword/NewPassword';
import MyTicketTable from './components/myTicket/MyTicket';
import BuyTicket from './components/buyTicket/BuyTicket';
import BookTicket from './components/bookTicket/BookTicket';

// Components
import Navbar from './components/navbar/Navbar';
import Footer from './components/footer/Footer';

// Styles
import './tailwind.css';

// Private Route Component
const PrivateRoute = ({ component: Component, ...rest }) => {
  const { user } = useAuth();
  
  return (
    <Route
      {...rest}
      render={(props) => {
        const authToken = localStorage.getItem('authToken');
        if (user || authToken) {
          return <Component {...props} />;
        } else {
          return <Redirect to="/signup" />;
        }
      }}
    />
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <LocalStorageProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Switch>
                {/* Public Routes */}
                <Route exact path="/" component={Index} />
                <Route path="/signup" component={Login} />
                <Route path="/payment" component={Payment} />
                <Route path="/usdt-pay" component={UsdtPay} />
                <Route path="/email-confirm" component={Subscribe} />
                <Route path="/reset-password" component={ResetPassword} />
                <Route path="/change-password" component={NewPassword} />
                
                {/* Private Routes */}
                <PrivateRoute path="/profile" component={Profile} />
                <PrivateRoute path="/dashboard" component={Dashboard} />
                <PrivateRoute path="/my-tickets" component={MyTicketTable} />
                <PrivateRoute path="/buy-ticket" component={BuyTicket} />
                <PrivateRoute path="/book/:ticketId" component={BookTicket} />
                
                {/* Fallback route */}
                <Route render={() => <Redirect to="/" />} />
              </Switch>
            </main>
            <Footer />
          </div>
        </LocalStorageProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;