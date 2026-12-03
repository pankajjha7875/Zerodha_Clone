import React, { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, mode = "BUY", initialPrice = 0 }) => {
  const generalContext = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(initialPrice || 0);
  const [error, setError] = useState("");

  const isSell = mode === "SELL";
  const parsedQty = Number(stockQuantity) || 0;
  const parsedPrice = Number(stockPrice) || 0;
  const marginRequired = (parsedQty * parsedPrice).toFixed(2);

  const handleSubmit = async () => {
    if (parsedQty <= 0) {
      setError("Quantity must be at least 1.");
      return;
    }
    if (parsedPrice < 0) {
      setError("Price cannot be negative.");
      return;
    }
    setError("");
    await generalContext.placeOrder({
      name: uid,
      qty: parsedQty,
      price: parsedPrice,
      mode,
    });
    generalContext.closeBuyWindow();
  };

  const handleCancelClick = () => {
    generalContext.closeBuyWindow();
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div
        className="header"
        style={{ background: isSell ? "#ff5722" : "#4184f3" }}
      >
        <h3>
          {isSell ? "Sell" : "Buy"} {uid} <span>NSE</span>
        </h3>
      </div>

      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              min="0"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
        {error && <p className="order-error">{error}</p>}
      </div>

      <div className="buttons">
        <span>Margin required ₹{marginRequired}</span>
        <div>
          <button
            type="button"
            className={isSell ? "btn btn-orange" : "btn btn-blue"}
            onClick={handleSubmit}
          >
            {isSell ? "Sell" : "Buy"}
          </button>
          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
