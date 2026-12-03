import React, { useState } from "react";

function Brokerage() {
  const [activeTab, setActiveTab] = useState("calculator");
  const [segment, setSegment] = useState("intraday");
  const [buyPrice, setBuyPrice] = useState(1000);
  const [sellPrice, setSellPrice] = useState(1100);
  const [qty, setQty] = useState(10);

  const turnover = (Number(buyPrice) + Number(sellPrice)) * Number(qty);
  const brokerage =
    segment === "delivery"
      ? 0
      : Math.min(20, Number(buyPrice) * Number(qty) * 0.0003) +
        Math.min(20, Number(sellPrice) * Number(qty) * 0.0003);
  const stt =
    segment === "delivery"
      ? turnover * 0.001
      : Number(sellPrice) * Number(qty) * 0.00025;
  const exchangeTxn = turnover * 0.0000345;
  const gst = (brokerage + exchangeTxn) * 0.18;
  const totalCharges = brokerage + stt + exchangeTxn + gst;
  const netPnL =
    (Number(sellPrice) - Number(buyPrice)) * Number(qty) - totalCharges;

  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center border-top">
        <div className="col-8 p-4">
          <button
            type="button"
            className="btn btn-link p-0 text-decoration-none"
            onClick={() =>
              setActiveTab((prev) =>
                prev === "calculator" ? "none" : "calculator"
              )
            }
          >
            <h3 className="fs-5">Brokerage calculator</h3>
          </button>

          {activeTab === "calculator" && (
            <div className="card p-3 mt-3 mb-4 text-start bg-light border">
              <div className="row g-2">
                <div className="col-md-3">
                  <label className="form-label small">Segment</label>
                  <select
                    className="form-select form-select-sm"
                    value={segment}
                    onChange={(e) => setSegment(e.target.value)}
                  >
                    <option value="intraday">Intraday Equity</option>
                    <option value="delivery">Delivery Equity</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label small">Buy Price (₹)</label>
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    value={buyPrice}
                    onChange={(e) => setBuyPrice(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small">Sell Price (₹)</label>
                  <input
                    type="number"
                    className="form-control form-control-sm"
                    value={sellPrice}
                    onChange={(e) => setSellPrice(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    className="form-control form-control-sm"
                    value={qty}
                    onChange={(e) => setQty(e.target.value)}
                  />
                </div>
              </div>
              <div className="d-flex flex-wrap gap-4 mt-3 pt-2 border-top small">
                <span>
                  Turnover: <strong>₹{turnover.toFixed(2)}</strong>
                </span>
                <span>
                  Brokerage: <strong>₹{brokerage.toFixed(2)}</strong>
                </span>
                <span>
                  Total Taxes &amp; Charges:{" "}
                  <strong>₹{totalCharges.toFixed(2)}</strong>
                </span>
                <span className={netPnL >= 0 ? "text-success" : "text-danger"}>
                  Net P&amp;L: <strong>₹{netPnL.toFixed(2)}</strong>
                </span>
              </div>
            </div>
          )}

          <ul
            style={{ textAlign: "left", lineHeight: "2.5", fontSize: "12px" }}
            className="text-muted mt-3"
          >
            <li>
              Call &amp; Trade and RMS auto-squareoff: Additional charges of ₹50
              + GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>
        <div className="col-4 p-4">
          <button
            type="button"
            className="btn btn-link p-0 text-decoration-none"
            onClick={() =>
              setActiveTab((prev) => (prev === "charges" ? "none" : "charges"))
            }
          >
            <h3 className="fs-5">List of charges</h3>
          </button>

          {activeTab === "charges" && (
            <div className="card p-3 mt-3 text-start bg-light border small">
              <p className="mb-1">
                <strong>Equity Delivery:</strong> ₹0 brokerage
              </p>
              <p className="mb-1">
                <strong>Equity Intraday:</strong> ₹20 or 0.03% per executed order
              </p>
              <p className="mb-1">
                <strong>Equity Futures:</strong> ₹20 or 0.03% per executed order
              </p>
              <p className="mb-1">
                <strong>Equity Options:</strong> Flat ₹20 per executed order
              </p>
              <p className="mb-0">
                <strong>DP Charges:</strong> ₹13.5 + GST per scrip on sell
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Brokerage;
