import { Container } from "react-bootstrap";
import React, { useState } from "react";
import FAQSImage from "../../assets/images/index/faqs.png";

const FAQS = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const faqData = [
        {
            id: 1,
            question: "How do I make a payment for your services?",
            answer:
                "You can make a payment through credit card, bank transfer, or online payment gateways available on our platform.",
        },
        {
            id: 2,
            question: "What’s the process for shipment tracking?",
            answer: "You can make a payment through credit card, bank transfer, or online payment gateways available on our platform.",
        },
        {
            id: 3,
            question: "Do you have tips for first-time shippers?",
            answer: "You can make a payment through credit card, bank transfer, or online payment gateways available on our platform.",
        },
        {
            id: 4,
            question: "How do I make a payment for your services?",
            answer:
                "You can make a payment through credit card, bank transfer, or online payment gateways available on our platform.",
        },
        {
            id: 5,
            question: "What’s the process for shipment tracking?",
            answer: "You can make a payment through credit card, bank transfer, or online payment gateways available on our platform.",
        },
    ];

    const toggleIndex = (index) => {
        setActiveIndex((prev) => (prev === index ? -1 : index));
    };

    return (
        <section className="FAQS">
            <Container>
                <div className="d-flex flex-column align-items-center justify-content-center text-center">
                    <div className="d-flex align-items-center gap-2">
                        <hr />
                        <h3> FAQ </h3>
                        <hr />
                    </div>
                    <h2>
                        Questions <span>&</span> Answers
                    </h2>
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <div className="d-flex flex-column Q_A">
                            <h4>Questions</h4>
                            {faqData.map((item, index) => (
                                <div
                                    key={item.id}
                                    className={`faq-item ${activeIndex === index ? "active" : ""}`}
                                >
                                    <div className="faq-question" onClick={() => toggleIndex(index)}>
                                        <span className="number">{item.id}</span>
                                        <h5>{item.question}</h5>
                                        <span className="arrow">
                                            {activeIndex === index ? "˄" : "˅"}
                                        </span>
                                    </div>
                                    {activeIndex === index && item.answer && (
                                        <div className="faq-answer">
                                            <p>{item.answer}</p>
                                            <hr className="border_line" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-md-6">
                        <figure>
                            <img src={FAQSImage} alt="FAQ Visual" className="img-fluid rounded" />
                        </figure>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default FAQS;
