import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faMapMarkedAlt } from '@fortawesome/free-solid-svg-icons';

import gallery1 from '../../assets/images/index/gallery1.png';
import gallery2 from '../../assets/images/index/gallery2.png';
import gallery3 from '../../assets/images/index/gallery3.png';
import gallery4 from '../../assets/images/index/gallery4.png';
import gallery5 from '../../assets/images/index/gallery5.png';
import gallery6 from '../../assets/images/index/gallery6.png';
import gallery7 from '../../assets/images/index/gallery7.png';
import gallery8 from '../../assets/images/index/gallery8.png';


function Gallery() {
    return (
        <section className="Gallery">
            <Container>
                <div className='d-flex flex-column align-items-center justify-content-center text-center'>
                    <div className='d-flex align-items-center gap-2'>
                        <hr />
                        <h3>Our Gallery</h3>
                        <hr />
                    </div>
                    <h2>Warehouse <span>and Transportation</span> Highlights</h2>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery1} alt="gallery1" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery2} alt="gallery2" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery3} alt="gallery3" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery4} alt="gallery4" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery5} alt="gallery5" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery6} alt="gallery6" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery7} alt="gallery7" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="Gall_Box position-relative">
                            <figure>
                                <img src={gallery8} alt="gallery8" />
                            </figure>
                            <div className="icon-box d-flex align-items-center justify-content-center gap-3">
                                <a href="#">
                                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                                </a>
                                <a href="#">
                                    <FontAwesomeIcon icon={faSearch} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>

    );
}

export default Gallery;