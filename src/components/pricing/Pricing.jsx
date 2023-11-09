import React, { Component } from 'react';
import './pricing.css';
import ico1 from '../../assets/ico1.png';
import ico2 from '../../assets/ico2.png';
import ico3 from '../../assets/ico3.png';
import Button from '../button/Button';

class Pricing extends Component {
    // Define an array of pricing plans as JSON objects
    pricingPlans = [
        {
            title: 'Community',
            price: '$300/year',
            img: ico1,
            description: [
                'Trading News & Resources',
                'Signals and Projections',
                'Market Analysis',
                '',
                '',
                '',
                '',
            ],
        },
        {
            title: 'Premium',
            price: '$2,000/year',
            img: ico2,
            description: [
                'Network with Clan Members',
                'Trading News & Resources',
                'Signals and Projections',
                'NFP and Market Analysis',
                '',
                '',
                '',
            ],
        },
        {
            title: 'For Life',
            price: '$10,000',
            img: ico3,
            description: [
                'Network with Clan Mac',
                'Trading News & Resources',
                'Signals and Projections',
                'NFP and Market Analysis',
                'One-on-One Mentorship',
                'Advanced Trading Courses',
                'For Life Membership Access',
            ],
        },
    ];

    render() {
        return (
            <div className="pricing-container">
                <h1 className='pricing-heading'>Pricing</h1>

                <div className="pricing-box">
                    {this.pricingPlans.map((plan, index) => (
                        <div className="pricing-plan" key={index}>
                            <div className='plan-head'>
                                <div className='plan-head-details'>
                                    <p>{plan.title}</p>
                                    <h4 className='big'>{plan.price}</h4>
                                </div>
                                <div className='layout-img' style={{ background: `url(${plan.img})`, backgroundSize: "contain", backgroundPositionX: "100%", backgroundPositionY: "0", backgroundRepeat: "no-repeat" }}></div>
                            </div>
                            {plan.description.some(item => item.trim() !== '') && (
                                <ul>
                                    {plan.description.map((item, itemIndex) => (
                                        // Conditionally render list items if the description is not an empty string
                                        item.trim() !== '' && <li key={itemIndex}>{item}</li>
                                    ))}
                                </ul>
                            )}
                            <Button text="Purchase Now" link="/signup" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default Pricing;
