import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import Service1 from '../../assets/images/index/service1.png';
import Service2 from '../../assets/images/index/service2.png';
import Service3 from '../../assets/images/index/service3.png';

const serviceData = [
    { img: Service1, title: 'Ocean Freight' },
    { img: Service2, title: 'Air Freight' },
    { img: Service3, title: 'Land Transportation' },
];

function Services() {
    return (
        <section className='Services'>
            <Container>
                <div className='d-flex flex-column align-items-center justify-content-center text-center'>
                    <div className='d-flex align-items-center gap-2'>
                        <hr />
                        <h3>Our Services</h3>
                        <hr />
                    </div>
                    <h2>What We Make <span>Available</span></h2>
                    <p>
                        Our logistics services include efficient transportation,
                        warehousing, and supply chain management tailored to your needs.
                        We ensure timely deliveries, real-time tracking,
                        and seamless operations for businesses of all sizes.
                    </p>
                </div>
                <div className='row'>
                    {serviceData.map((service, index) => (
                        <div className={`col-lg-4 col-md-4 ${index === 1 ? 'mt-lg-5 mt-md-4' : ''}`} key={index}>
                            <div className='Ser_Card d-flex flex-column align-items-center justify-content-center position-relative'>
                                <figure>
                                    <img src={service.img} alt={service.title} />
                                </figure>
                                <div className='Box d-flex flex-column gap-2 align-items-center justify-content-center position-absolute'>
                                    <h4>{service.title}</h4>
                                    <a href='#'>
                                        Learn More <FontAwesomeIcon icon={faArrowRight} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Services;
