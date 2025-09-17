import { Container } from 'react-bootstrap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import Brand1 from '../../assets/images/index/brand1.png';
import Brand2 from '../../assets/images/index/brand2.png';
import Brand3 from '../../assets/images/index/brand3.png';
import Brand4 from '../../assets/images/index/brand4.png';

function Brands() {
    return (
        <section className="Brands">
            <Container>
                <div className='d-flex flex-column align-items-center justify-content-center text-center gap-2'>
                    <div className='d-flex align-items-center gap-2'>
                        <hr />
                        <h3>OUR SUPPOTERS</h3>
                        <hr />
                    </div>
                    <h2>Delivering <span>Success for Top</span> Brands</h2>
                </div>
                <div className="swipper">
                    <Swiper
                        loop={true}
                        autoplay={{
                            delay: 2000,
                            disableOnInteraction: false,
                        }}
                        modules={[Autoplay]}
                        className="mySwiper"
                        breakpoints={{
                            0: {
                                slidesPerView: 2, // Mobile
                            },
                            400: {
                                slidesPerView: 3, // Mobile
                            },
                            768: {
                                slidesPerView: 3, // Tablets
                            },
                            992: {
                                slidesPerView: 4, // Desktops and up
                            },
                        }}
                    >
                        <SwiperSlide>
                            <a href="#"><img src={Brand1} alt="Brand 1" /></a>
                        </SwiperSlide>
                        <SwiperSlide>
                            <a href="#"><img src={Brand2} alt="Brand 2" /></a>
                        </SwiperSlide>
                        <SwiperSlide>
                            <a href="#"><img src={Brand3} alt="Brand 3" /></a>
                        </SwiperSlide>
                        <SwiperSlide>
                            <a href="#"><img src={Brand4} alt="Brand 4" /></a>
                        </SwiperSlide>
                        <SwiperSlide>
                            <a href="#"><img src={Brand1} alt="Brand 1" /></a>
                        </SwiperSlide>
                        <SwiperSlide>
                            <a href="#"><img src={Brand2} alt="Brand 2" /></a>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </Container>
        </section>

    )
}
export default Brands;