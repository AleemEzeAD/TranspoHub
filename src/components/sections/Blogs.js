import { Container } from 'react-bootstrap';
import { FaUser, FaCalendarAlt } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import Blog1 from '../../assets/images/index/blog1.png';
import Blog2 from '../../assets/images/index/blog2.png';
import Blog3 from '../../assets/images/index/blog3.png';

const blogs = [
    {
        image: Blog1,
        title: 'Delivering Your Cargo with Precision',
        text: 'It is the movement of goods overland using trucks and other vehicles, enabling flexible, door-to-door delivery.',
        author: 'Admin',
        date: 'November 14\\2024',
    },
    {
        image: Blog2,
        title: 'Fast and Reliable Air Freight Solutions',
        text: 'Air cargo is the transportation of goods and commodities via aircraft, offering fast and efficient delivery over long distances.',
        author: 'Admin',
        date: 'November 14\\2024',
    },
    {
        image: Blog3,
        title: 'Ocean Freight Solutions for Every Need',
        text: 'It is a cost-effective solution for moving of long distance, commonly utilized cargo that may not be viable by air.',
        author: 'Admin',
        date: 'November 14\\2024',
    },
    {
        image: Blog1,
        title: 'Delivering Your Cargo with Precision',
        text: 'It is the movement of goods overland using trucks and other vehicles, enabling flexible, door-to-door delivery.',
        author: 'Admin',
        date: 'November 14\\2024',
    },
    {
        image: Blog2,
        title: 'Fast and Reliable Air Freight Solutions',
        text: 'Air cargo is the transportation of goods and commodities via aircraft, offering fast and efficient delivery over long distances.',
        author: 'Admin',
        date: 'November 14\\2024',
    },
    {
        image: Blog3,
        title: 'Ocean Freight Solutions for Every Need',
        text: 'It is a cost-effective solution for moving of long distance, commonly utilized cargo that may not be viable by air.',
        author: 'Admin',
        date: 'November 14\\2024',
    },
];

const BlogSection = () => {
    return (
        <section className="Blogs">
            <Container>
                <div className='d-flex flex-column align-items-center text-center mb-4'>
                    <div className='d-flex align-items-center gap-2'>
                        <hr />
                        <h3>OUR NEWS FROM BLOG</h3>
                        <hr />
                    </div>
                    <h2>Tips <span>&</span> Guides</h2>
                </div>

                <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom'
                    }}
                    breakpoints={{
                        500: {
                            slidesPerView: 2,
                        },
                        992: {
                            slidesPerView: 3,
                        }
                    }}
                    className="blog-swiper"
                >
                    {blogs.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="blog_card h-100 d-flex flex-column">
                                <figure>
                                    <img src={item.image} alt={item.title} />
                                </figure>
                                <div className="blog_content d-flex flex-column">
                                    <span className='who_post'><FaUser /> By {item.author}</span>
                                    <a href='#'><h4>{item.title}</h4></a>
                                    <p className="blog_text">{item.text}</p>
                                    <div className="date">
                                        <FaCalendarAlt /> <span>{item.date}</span>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom navigation buttons */}
                <div className="d-flex justify-content-center mt-md-4 gap-3">
                    <button className="swiper-button-prev-custom hover1">
                        <i className="fas fa-arrow-left"></i>
                    </button>
                    <button className="swiper-button-next-custom hover1">
                        <i className="fas fa-arrow-right"></i>
                    </button>
                </div>

                <div className="d-flex align-items-center justify-content-center mt-4">
                    <a href='#' className='hover1'>See The Latest</a>
                </div>
            </Container>
        </section>
    );
};

export default BlogSection;
