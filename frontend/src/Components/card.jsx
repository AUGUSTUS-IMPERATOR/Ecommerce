import React from 'react';

const cardContainerStyle = {
  width: "300px",
  display: "flex",
  flexDirection: "row",
  border: "1px solid rgba(0, 0, 0, 0.1)",
  padding: "16px",
  borderRadius: "8px",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
  textAlign: "center",
  backgroundColor: "#fff",
};

const cardLogoStyle = {
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  marginBottom: "16px",
};

const cardTitleStyle = {
  fontSize: "18px",
  fontWeight: "bold",
  marginBottom: "8px",
  color: "#333",
};

const cardNumberStyle = {
  fontSize: "24px",
  fontWeight: "bold",
  color: "#007bff",
};
const cartContentStyle = {
    display:"flex",
    flexDirection:"column",
    gap:"1rem",
    flex: 1,
    textAlign:"left"
}
const Cards = ({ image, title, number,isCurrency=false }) => {
  return (
    <div style={cardContainerStyle}>

        <div className="cartContent" style={cartContentStyle}>
            <div style={cardTitleStyle}>
                {title}
            </div>
            <div style={cardNumberStyle}>
                {number}{isCurrency ? "$" : ""}
            </div>
        </div>

        <div>
            <img src={image} alt={title} style={cardLogoStyle} />
        </div>
    </div>
  );
};

export default Cards;
