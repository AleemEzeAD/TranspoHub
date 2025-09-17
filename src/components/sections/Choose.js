import { Container } from 'react-bootstrap';
import Check from '../../assets/icons/check.png';
import Clock from '../../assets//icons/24.png';
import Choose1 from '../../assets/images/index/choose1.png';
import Choose2 from '../../assets/images/index/choose2.png';
import Choose3 from '../../assets/images/index/choose3.png';



function Choose() {
    return (
        <section className='Choose'>
            <Container>
                <div className='row'>
                    <div className='col-lg-6 col-md-6'>
                        <div className='d-flex flex-column gap-3 align-items-md-start justify-content-md-start align-items-center justify-content-center text-md-start text-center'>
                            <div className='d-flex align-items-center gap-2'>
                                <hr />
                                <h3>WHY CHOOSE US</h3>
                                <hr />
                            </div>
                            <h2><span>Benefits</span> of Choosing Us</h2>
                            <p>
                                It is a reliable and cost-effective solution that offers customized logistics services, ensuring your goods are handled with care and delivered safely, efficiently, and on time no matter the destination or complexity of the journey.
                            </p>
                            <ul className='d-flex flex-column text-start'>
                                <li>
                                    <span><img src={Check} alt='' /></span>
                                    Advanced Tracking & Transparency
                                </li>
                                <li>
                                    <span><img src={Check} alt='' /></span>
                                    Nationwide & Global Reach
                                </li>
                                <li>
                                    <span><img src={Check} alt='' /></span>
                                    Tailored Logistics Services
                                </li>
                                <li>
                                    <span><img src={Check} alt='' /></span>
                                    Reliability You Can Trust
                                </li>
                                <li>
                                    <span><img src={Check} alt='' /></span>
                                    Cost-Effective Solutions
                                </li>
                            </ul>
                            <div className='mt-2'>
                                <a href="#" className="hover1">See Details</a>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6'>
                        <div className='d-flex flex-column main_part'>
                            <figure className='d-flex'>
                                <img src={Choose1} alt='The responsible person verifying the product' />
                                <img src={Choose2} alt='The team counting the products' />
                            </figure>
                            <figure>
                                <img src={Choose3} className='w-100' alt='The products recieved the clients successfully' />
                            </figure>
                            <div className='d-flex align-items-center clock'>
                                <img src={Clock} alt='' />
                                <strong>24/7 Hour Support</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}

export default Choose;
