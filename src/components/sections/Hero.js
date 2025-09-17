import { Container } from 'react-bootstrap';

function Hero() {
    return (
        <section className="Hero">
            <Container>
                <div className='d-flex flex-column align-items-center justify-content-center text-center'>
                    <h3>TranspoHub & Logistics</h3>
                    <h1>Transpo<span>Hub</span> & Logistics Provide World Best Transportation Services </h1>
                    <p>We provide freight transportation via road, air, sea, or rail to warehousing and
                        distribution, TranspoHub offers a comprehensive suite of services designed to
                        streamline the movement of goods. With a focus on efficiency, the company
                        provides supply chain management expertise, ensuring that clients can optimize
                        their logistics processes and minimize costs. </p>
                    <div className='d-flex flex-wrap align-items-center gap-2 mt-2'>
                        <a href="#" className="hover1">Get Started</a>
                        <a href="#" className="hover1">Track Shipment</a>
                    </div>
                </div>
            </Container>
        </section>
    );
}

export default Hero;