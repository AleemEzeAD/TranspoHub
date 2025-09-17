import { Container } from "react-bootstrap";
import Image1 from "../../assets/images/index/who1.png";
import Image2 from "../../assets/images/index/who2.png";
import Image3 from "../../assets/images/index/who3.png";
import Experience from "../../assets/icons/exp-icon.png";

function Who() {
    return (
        <section className="Who">
            <Container className="position-relative">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="d-flex flex-column gap-lg-4 gap-md-3 gap-2 align-items-lg-start align-items-center justify-content-lg-start justify-content-center text-lg-start text-center">
                            <div className="d-flex align-items-center gap-2">
                                <h3>WHO WE ARE</h3>
                                <hr />
                            </div>
                            <h2>
                                We are the <span>foremost transport</span> company on a global scale
                            </h2>
                            <p>
                                We are dedicated to providing efficient, reliable, and innovative
                                logistics solutions for businesses of all sizes.With a focus seamless
                                transportation, warehousing, and distribution services,
                                our team works tirelessly to ensure your goods are handled
                                with care and delivered on time. Leveraging advanced technology
                                and a skilled workforce, we strive to simplify complex supply
                                chains and create tailored logistics strategies to meet each
                                client’s unique needs. At TranpoHub Logistics, our commitment
                                is to drive growth, reduce costs, and improve operational efficiency,
                                making us a trusted partner in today’s
                                fast-paced logistics industry
                            </p>
                            <div className="mt-2 d-flex flex-wrap align-items-center gap-2">
                                <a href="#" className="hover1">Discover Our Story</a>
                                <a href="#" className="hover2">About Us</a>
                            </div>
                            <div className="Exp_Box d-flex align-items-center gap-3">
                                <h4>16</h4>
                                <hr className="line" />
                                <p className="exp-p">
                                    Years of Experience
                                </p>
                                <img src={Experience} alt="Experience icon" />
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="d-flex flex-md-row flex-column gap-3 h-100">
                            <img src={Image1} alt="The Luggage keeper" />
                            <figure>
                                <img src={Image2} alt="Luggage on the ships" />
                                <img src={Image3} alt="Luggage on bases" />
                            </figure>
                        </div>

                    </div>
                </div>
            </Container>
        </section>
    )
}
export default Who;