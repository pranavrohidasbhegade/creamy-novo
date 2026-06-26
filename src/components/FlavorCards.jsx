import chocolate from "../assets/chocoleter.jpg";
import strawberry from "../assets/strawberry.jpg";
import vanilla from "../assets/vanlime.jpg";
import mango from "../assets/mango.jpg";

function FlavorCards() {
    const flavors = [
        {
            name: "Chocolate",
            image: chocolate,
        },
        {
            name: "Strawberry",
            image: strawberry,
        },
        {
            name: "Vanilla",
            image: vanilla,
        },
        {
            name: "Mango",
            image: mango,
        },
    ];

    return (
        <div className="container py-5">
            <h2 className="text-center mb-5">
                Popular Flavors
            </h2>

            <div className="row">
                {flavors.map((item, index) => (
                    <div className="col-md-3" key={index}>
                        <div className="card bg-dark text-white h-100">
                            <img
                                src={item.image}
                                className="card-img-top"
                                alt={item.name}
                            />

                            <div className="card-body text-center">
                                <h5>{item.name}</h5>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default FlavorCards;