import { Container } from "react-bootstrap";
import Air from "../../assets/images/index/air.png";
import Train from "../../assets/images/index/train.png";
import Sea from "../../assets/images/index/sea.png";

import Plan from "../../assets/icons/plane.png";
import Rail from "../../assets/icons/train-icon.png";
import kayak from "../../assets/icons/kayak.png";

const transportData = [
    {
        id: 1,
        title: "AIR TRANSPORT",
        description: "It is a fast and efficient mode of moving goods and passengers across long distances.",
        image: Air,
        icon: Plan
    },
    {
        id: 2,
        title: "RAIL TRANSPORT",
        description: "It is the movement of goods and passengers over long distances and using  trains.",
        image: Train,
        icon: Rail
    },
    {
        id: 3,
        title: "SEA TRANSPORT",
        description: "It is the movement of goods and passengers over water by ships or vessels transporation.",
        image: Sea,
        icon: kayak
    }
];

function What() {
    return (
        <section className="What">
            <Container>
                <div className="d-flex flex-column align-items-center justify-content-center text-center">
                    <div className="d-flex gap-2 align-items-center">
                        <hr />  <h3>WHAT WE DO</h3> <hr />
                    </div>
                    <h2>Safe, Cost-Effective & <span>Trustworthy</span> Logistics Solutions</h2>
                    <p>
                        It ensure the secure transportation of goods while minimizing
                        expenses and maintaining reliability. They focus
                        on delivering high-quality service that meets customer
                        expectations without compromising affordability or safety.

                    </p>
                </div>
                <div className="row">
                    {transportData.map((item) => (
                        <div className="col-lg-4 col-md-4" key={item.id}>
                            <div className="d-flex flex-column What_We_Do">
                                <figure>
                                    <img src={item.image} alt={item.title} />
                                </figure>
                                <div className="d-flex gap-3 p-3 justify-content-between">
                                    <div className="icon-bg">
                                        <img src={item.icon} alt={`${item.title} icon`} />
                                    </div>
                                    <div className="d-flex flex-column gap-2">
                                        <h4>{item.title}</h4>
                                        <p>{item.description}</p>
                                        <div className="mt-2">
                                            <a href="#" className="hover1">View More</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default What;
