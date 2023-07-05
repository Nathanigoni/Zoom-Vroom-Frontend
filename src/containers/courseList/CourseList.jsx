import React from "react";
import Button from "../../components/button/Button";
import './courseList.css'

const items = [
    {
        id: "$500",
        imgSrc: "https://images.unsplash.com/photo-1661956602868-6ae368943878?ixlib=rb-4.0.3&ixid=MnwxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        title: "Many begin but only selected few reign",
        description:
            "Discover the secrets of Forex trading with our comprehensive course. Join us and unlock the potential of the global financial markets. Learn the fundamentals of Forex, from understanding currency pairs to analyzing market trends. Master the art of technical analysis and develop effective trading strategies. Gain the confidence to navigate the Forex market and start trading now.",
        buttonText: "Get Course",
    },
    {
        id: "$500",
        imgSrc: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
        title: "Value your financial growth exclusively",
        description:
            "Unlock the secrets of currency trading with our comprehensive course. Dive deep into the world of forex and gain a clear understanding of the dynamics that drive currency markets. Learn how to analyze market trends, interpret charts, and make informed trading decisions. With expert guidance, you'll explore various trading strategies and risk management techniques.",
        buttonText: "Pre-order",
    },
];

function CourseList() {
    return (
        <section className="p-4 lg:p-8 dark:text-gray-100">
            <div className="course-container mx-auto space-y-12 px-28">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="course-card overflow-hidden rounded-2xl"
                    >
                        <div className="course-img" style={{background: `url(${item.imgSrc})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                            {/* <img
                            src={item.imgSrc}
                            alt=""
                            className="h-80 dark:bg-gray-500 aspect-video"
                        /> */}
                        </div>
                        <div className="flex flex-col justify-center flex-1 p-8">
                            <span className="text-xs uppercase">
                                {item.id}
                            </span>
                            <h3 className="course-title mt-3">{item.title}</h3>
                            <p className="course-detatils mb-6 mt-2">{item.description}</p>
                            <Button text={item.buttonText} link="/payment"/>

                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default CourseList;




