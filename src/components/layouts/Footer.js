import React, { useEffect } from "react";
import { Container } from "react-bootstrap";
import {
    FaMapMarkerAlt,
    FaEnvelope,
    FaPhoneAlt,
    FaWhatsapp,
    FaTwitter,
    FaFacebookF,
    FaYoutube,
    FaInstagram,
    FaPaperPlane,
} from "react-icons/fa";
import gsap from "gsap";
import Logo from '../../assets/images/Logo.png';
import FooterMap from '../../assets/images/index/footerMap.png';

function Footer() {
    // gsap hover effect used below
    useEffect(() => {
        const buttons = document.querySelectorAll('.hover3');

        buttons.forEach(btn => {
            btn.addEventListener('mouseenter', () => {
                gsap.to(btn, {
                    boxShadow: '0 0 20px #FFA500',
                    duration: 0.3,
                    ease: 'power1.out'
                });
            });

            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, {
                    boxShadow: 'none',
                    duration: 0.3,
                    ease: 'power1.out'
                });
            });
        });

        // Cleanup to avoid memory leaks
        return () => {
            buttons.forEach(btn => {
                btn.removeEventListener('mouseenter', () => { });
                btn.removeEventListener('mouseleave', () => { });
            });
        };
    }, []);

    return (
        <footer>
            <Container>
                <div className="footer_content d-flex flex-column">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="w-100 d-flex align-items-center gap-md-5">
                                <div className="d-flex flex-column gap-2">
                                    <h3>Visit Us</h3>
                                    <p>Connect with us to experience logistic solutions for your needs.</p>
                                </div>
                                <div>
                                    <a href="#" className="cont_icons hover3">
                                        <FaMapMarkerAlt />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="w-100 d-flex align-items-center gap-md-5">
                                <div className="d-flex flex-column gap-2">
                                    <h3>Mail Us</h3>
                                    <p>transpohub@gmail.com</p>
                                    <p>logistic@gmail.com</p>
                                </div>
                                <div>
                                    <a href="#" className="cont_icons hover3">
                                        <FaEnvelope />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="w-100 d-flex align-items-center gap-md-5">
                                <div className="d-flex flex-column gap-2">
                                    <h3>Contact Us</h3>
                                    <p>+923843985743</p>
                                    <p>+923945983843</p>
                                </div>
                                <div>
                                    <a href="#" className="cont_icons hover3">
                                        <FaPhoneAlt />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="hr"></div>

                    <div className="row">
                        <div className="col-md-4">
                            <div className="d-flex flex-column gap-3 side_A">
                                <figure className="F_logo">
                                    <a href="#">
                                        <img rel="preload" as="image" src={Logo} alt="Logo icon" />
                                    </a>
                                </figure>
                                <p>
                                    It is a logistics website offering seamless transportation and supply chain logistics
                                    management solutions, connecting businesses. It provides a platform for efficient
                                    freight booking.
                                </p>
                                <div className="d-flex align-items-center gap-2 flex-wrap social_icons">
                                    <a href="#" target="_blank" className="social hover3" rel="noopener noreferrer">
                                        <FaWhatsapp />
                                    </a>
                                    <a href="#" target="_blank" className="social hover3" rel="noopener noreferrer">
                                        <FaTwitter />
                                    </a>
                                    <a href="#" target="_blank" className="social hover3" rel="noopener noreferrer">
                                        <FaFacebookF />
                                    </a>
                                    <a href="#" target="_blank" className="social hover3" rel="noopener noreferrer">
                                        <FaYoutube />
                                    </a>
                                    <a href="#" target="_blank" className="social hover3" rel="noopener noreferrer">
                                        <FaInstagram />
                                    </a>
                                </div>
                                <div className="mt-0">
                                    <a href="#" className="hover1">About Us</a>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="d-flex flex-column side_B">
                                <h3>Newsletter</h3>
                                <p>
                                    It typically includes articles, news, case studies, and company announcements aimed at
                                    keeping subscribers.
                                </p>
                                <form className="d-flex flex-column gap-3">
                                    <div className="Input_Gr d-flex align-items-center position-relative">
                                        <input placeholder="Enter Your Email" id="email" name="email" type="email" autoComplete="on" required />
                                        <span>
                                            <FaPaperPlane />
                                        </span>
                                    </div>
                                    <div className="mb-0">
                                        <button className="hover1">Subscribe</button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="d-flex flex-column side_C">
                                <h3>Location</h3>
                                <figure>
                                    <img src={FooterMap} alt="Find us on Worlds Map" />
                                </figure>
                            </div>
                        </div>
                    </div>

                    <div className="hr"></div>
                </div>
                <div className="copyright d-flex justify-content-center align-items-center text-center">
                    <p>Copyright &copy; 2025 TransportHub. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    );
}

export default Footer;
