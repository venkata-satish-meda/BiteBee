
import "bootstrap/dist/css/bootstrap.min.css";

function OrderGuide() {

  const cardStyle = {
    minHeight: "300px"
  };

  const imageStyle = {
    height: "175px",
    objectFit: "contain",
    padding: "12px"
  };

  const cards = [
    {
      image: "/src/assets/images/Select Food.png",
      title: "Select Food",
      description: "Select the type of food you want to order."
    },
    {
      image: "/src/assets/images/Customization.png",
      title: "Customization",
      description: "Add ingredients, make modifications, and share your food preferences."
    },
    {
      image: "/src/assets/images/Placement.png",
      title: "Placement",
      description: "Add your selected items to the cart and provide your contact details to place the order."
    },
    {
      image: "/src/assets/images/Pick up.png",
      title: "Delivery/Pickup",
      description: "Receive your order at your doorstep or collect it from the restaurant."
    }
  ];

  return (
    <div className="popular-section py-5">

      <div className="text-section text-center py-4">
        <h1>How You Can Order</h1>
        <div
          className="mx-auto mt-2"
          style={{ width: "100px", height: "3px", backgroundColor: "#e5af10" }}
        ></div>
      </div>


      <div className="container mt-4">
        <div className="row g-3 justify-content-center">

          {cards.map((card, index) => (
            <div className="col-6 col-md-3" key={index}>
              <div className="card h-100 text-center border rounded-1 shadow-none" style={cardStyle}>
                <img
                  src={card.image}
                  className="card-img-top"
                  alt={card.title}
                  style={imageStyle}
                />

                <div className="card-body px-2 py-2">
                  <h5 className="card-title mb-2" style={{ fontSize: "16px" }}>
                    {card.title}
                  </h5>

                  <p className="card-text mb-0" style={{ fontSize: "15px", lineHeight: "1.5" }}>
                    {card.description}
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}

export default OrderGuide;
