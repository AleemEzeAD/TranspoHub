import { useEffect } from "react";
import { Container } from "react-bootstrap";
import Exp from "../../assets/icons/exp.png";
import Prod from "../../assets/icons/product.png";
import Win from "../../assets/icons/winning.png";
import Hap from "../../assets/icons/happy.png";

const counterData = [
    { img: Exp, finalValue: 16, suffix: "+", label: "Years Of Experience" },
    { img: Prod, finalValue: 8000, suffix: "K", label: "Products Developed" },
    { img: Win, finalValue: 40, suffix: "+", label: "Winning Awards" },
    { img: Hap, finalValue: 2200, suffix: "K", label: "Happy Clients" },
];

function Counters() {
    useEffect(() => {
        const animateNumbers = (element, finalValue, duration = 2000, isDecimal = false, suffix = "") => {
            let start = null;
            const decimalPlaces = isDecimal ? (finalValue.toString().split(".")[1] || "").length : 0;

            const numberFormatter = new Intl.NumberFormat("en-US", {
                minimumFractionDigits: decimalPlaces,
                maximumFractionDigits: decimalPlaces,
            });

            const step = (timestamp) => {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const currentValue = progress * finalValue;

                const formatted = numberFormatter.format(
                    isDecimal
                        ? currentValue.toFixed(decimalPlaces)
                        : Math.floor(currentValue)
                );

                if (progress < 1) {
                    element.textContent = formatted;
                    requestAnimationFrame(step);
                } else {
                    element.textContent = formatted + suffix;
                }
            };

            requestAnimationFrame(step);
        };

        const startNumberAnimation = () => {
            const elements = document.querySelectorAll(".number");
            const observer = new IntersectionObserver(
                (entries, observerInstance) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const el = entry.target;
                            const finalValueStr = el.getAttribute("data-final-value");
                            const suffix = el.getAttribute("data-suffix") || "";

                            // ✅ Safe check to prevent 'includes' on null
                            if (!finalValueStr) return;

                            const isDecimal = finalValueStr.includes(".");
                            const finalValue = isDecimal
                                ? parseFloat(finalValueStr)
                                : parseInt(finalValueStr, 10);

                            animateNumbers(el, finalValue, 2000, isDecimal, suffix);
                            observerInstance.unobserve(el); // Animate once
                        }
                    });
                },
                { threshold: 0.2 }
            );

            elements.forEach((el) => observer.observe(el));
        };

        startNumberAnimation();
    }, []);

    return (
        <section className="Counters py-5">
            <Container>
                <div className="row">
                    {counterData.map((item, index) => (
                        <div className="col-lg-3 col-md-6 col-sm-6 col-6" key={index}>
                            <div className="d-flex flex-column align-items-center justify-content-center text-center gap-2">
                                <figure className="mb-2">
                                    <img src={item.img} alt={item.label} />
                                </figure>
                                <h2
                                    className="number"
                                    data-final-value={item.finalValue}
                                    data-suffix={item.suffix}
                                >
                                    0
                                </h2>
                                <h3>{item.label}</h3>
                            </div>
                            <hr className="mx-0" />
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default Counters;
