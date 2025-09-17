import { Container } from 'react-bootstrap';
import Image from '../../assets/images/index/map.png';

function Request() {
    return (
        <section className='Request'>
            <Container>
                <div className='d-flex flex-column align-items-center justify-content-center text-center'>
                    <div className='d-flex align-items-center gap-2'>
                        <hr />
                        <h3>REQUEST SERVICES</h3>
                        <hr />
                    </div>
                    <h2>Pricing <span>Or Get A</span>Quote</h2>
                    <p>
                        This is to explore our customized shipping solutions
                        at competitive rates. Simply provide your shipment details,
                        and our team will quickly provide an accurate estimate tailored
                        to your needs. Start your hassle-free logistics journey with us today!
                    </p>
                </div>
                <div className='FormBG'>
                    <div className='row'>
                        <div className='col-lg-6 col-md-6'>
                            <div className='Form_Wrapper'>
                                <form className='d-flex flex-column'>
                                    <div className="d-flex flex-column">
                                        <input type="text" placeholder="Enter your name" required />
                                    </div>

                                    <div className="d-flex flex-column">
                                        <input type="email" placeholder="Enter your email" required />
                                    </div>

                                    <div className="d-flex flex-column">
                                        <div className="select-wrapper">
                                            <select className="custom-select" required defaultValue="">
                                                <option value="" disabled>Select Transport Type</option>
                                                <option value="truck">Truck</option>
                                                <option value="train">Train</option>
                                                <option value="ship">Ship</option>
                                                <option value="air">Airplane</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="d-flex flex-column">
                                        <div className="select-wrapper">
                                            <select className="custom-select" required defaultValue="">
                                                <option value="" disabled>Select Freight Type</option>
                                                <option value="ocean">Ocean Freight</option>
                                                <option value="air">Air Freight</option>
                                                <option value="land">Land Transportation</option>
                                            </select>

                                        </div>
                                    </div>
                                    <div className="d-flex flex-column">
                                        <textarea rows="4" placeholder="Your message..." required></textarea>
                                    </div>
                                    <div className='mt-0'>
                                        <button type="submit" className="hover1">Submit</button>
                                    </div>
                                </form>

                            </div>
                        </div>
                        <div className='col-lg-6 col-md-6'>
                            <figure>
                                <img src={Image} alt="Map image to find location" />
                            </figure>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Request