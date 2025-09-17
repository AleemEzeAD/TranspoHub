import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { Container } from 'react-bootstrap';

function Suppoters() {
    return (
        <section className='Suppoters'>
            <Container>
                <div className='BG'>
                    <div className='d-flex flex-column align-items-center justify-content-center text-center'>
                        <div className='d-flex align-items-center gap-2'>
                            <hr />
                            <h3>OUR SUPPOTERS</h3>
                            <hr />
                        </div>
                        <h2>Watch <span>Our Delivery Process</span> in Action</h2>
                        <p>
                            Experience the efficiency of our logistics firsthand—watch how we ensure seamless deliveries,
                            every time. See our dedicated team and cutting edge technology in action.
                        </p>
                        <div className='PlayBG mt-2'>
                            <a href="#" >
                                <FontAwesomeIcon icon={faPlay} />
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}
export default Suppoters;