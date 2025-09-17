import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Container from 'react-bootstrap/Container';

import userImage1 from '../../assets/images/index/tes1.png';
import userImage2 from '../../assets/images/index/tes2.png';
import quote from '../../assets/icons/quote.png';

const testimonials = [
    {
        name: 'Dianne Russell',
        role: 'Owner, Architecture Studio',
        text: 'Positive remarks on the secure handling and transport of goods, showing that TranspoHub takes great care to prevent losses or damages.',
        rating: 5,
        image: userImage1,
    },
    {
        name: 'Dianne Russell',
        role: 'Owner, Architecture Studio',
        text: 'Positive remarks on the secure handling and transport of goods, showing that TranspoHub takes great care to prevent losses or damages.',
        rating: 5,
        image: userImage2,
    },
];

const Testimonials = () => {
    return (
        <section className="Testimonials">
            <Container>
                <div className="d-flex flex-column align-items-center gap-2 justify-content-center text-center">
                    <p className="tag text-warning fw-bold">TESTIMONIAL</p>
                    <h2 className="fw-bold">
                        Client <span>Reviews</span>
                    </h2>
                    <p className="desc text-muted">
                        Client reviews are feedback or opinions provided by customers about their experience with a company's products or services.
                        They often highlight specific aspects such as quality, reliability, and customer service.
                    </p>
                </div>

                <Swiper
                    modules={[Navigation, Autoplay]}
                    navigation
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    className="testimonial-swiper"
                >
                    {testimonials.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="testimonial-box position-relative d-flex flex-column flex-md-row align-items-center justify-content-center">
                                <figure className="user-img">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                    />
                                </figure>
                                <div className="testimonial-content d-flex flex-column gap-2 align-items-center justify-content-center text-center">
                                    <h3>{item.name}</h3>
                                    <h5>{item.role}</h5>
                                    <div className="stars">
                                        {'★'.repeat(item.rating)}
                                    </div>
                                    <p className="review-text mb-0">“{item.text}”</p>
                                </div>
                                <figure>
                                    <img
                                        src={quote}
                                        alt="quote icon"
                                        className="quote"
                                    />
                                </figure>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Container>
        </section>
    );
};

export default Testimonials;
