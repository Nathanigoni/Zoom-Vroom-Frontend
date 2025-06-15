import React from 'react'
import Header from '../../containers/header/Header'
import Members from '../../containers/members/members'
import JoinUs from '../../containers/joinUs/JoinUs'
// import Testimonials from '../../containers/testimonials/Testimonials'
import Faq from '../../components/faq/Faq'
import United from '../../containers/united/United'
import Discount from '../../containers/discount/Discount'
import How from '../../containers/how/How'
import TestimonialsSection from '../../components/testimonial/Testimonial'
import BookingCard from '../../components/bookcard/BookCard'

const Index = () => {
    return (
        <>
            <Header />
            <How />
            <TestimonialsSection />
            {/* <Members /> */}
            {/* <div className='gradient'>
                <JoinUs />
                <Testimonials />
            </div> */}
            {/* <United /> */}
            <BookingCard />
            <Faq />
            {/* <Discount /> */}
        </>
    )
}

export default Index
