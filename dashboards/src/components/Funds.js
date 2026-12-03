import React, { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";

const Funds = () => {
  const { funds, addFunds, withdrawFunds, openCommodityAccount } =
    useContext(GeneralContext);
  const [modalMode, setModalMode] = useState(null); // "add" | "withdraw" | null
  const [amount, setAmount] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = Number(amount);
    if (!val || val <= 0) {
      setFeedback("Please enter a valid positive amount.");
      return;
    }

    if (modalMode === "add") {
      addFunds(val);
      setFeedback(`₹${val.toFixed(2)} added to your account.`);
      setModalMode(null);
      setAmount("");
    } else if (modalMode === "withdraw") {
      const ok = withdrawFunds(val);
      if (!ok) {
        setFeedback("Insufficient available cash for this withdrawal.");
        return;
      }
      setFeedback(`Withdrawal of ₹${val.toFixed(2)} initiated.`);
      setModalMode(null);
      setAmount("");
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <button
          type="button"
          className="btn btn-green"
          onClick={() => {
            setModalMode("add");
            setAmount("1000");
            setFeedback("");
          }}
        >
          Add funds
        </button>
        <button
          type="button"
          className="btn btn-blue"
          onClick={() => {
            setModalMode("withdraw");
            setAmount("500");
            setFeedback("");
          }}
        >
          Withdraw
        </button>
      </div>

      {feedback && <p className="success-msg">{feedback}</p>}

      {modalMode && (
        <div className="modal-backdrop" onClick={() => setModalMode(null)}>
          <div className="dashboard-modal" onClick={(e) => e.stopPropagation()}>
            <h4>{modalMode === "add" ? "Add Funds (UPI)" : "Withdraw Funds"}</h4>
            <p className="modal-subtitle">
              Available cash: ₹{funds.availableCash.toFixed(2)}
            </p>
            <form onSubmit={handleSubmit} className="alert-form">
              <label htmlFor="funds-amount">Amount (₹)</label>
              <input
                id="funds-amount"
                type="number"
                min="1"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
              <div className="quick-amounts">
                {[500, 1000, 5000, 10000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className="btn btn-grey"
                    onClick={() => setAmount(String(preset))}
                  >
                    +₹{preset}
                  </button>
                ))}
              </div>
              <div className="modal-actions">
                <button
                  type="submit"
                  className={
                    modalMode === "add" ? "btn btn-green" : "btn btn-blue"
                  }
                >
                  {modalMode === "add" ? "Confirm Deposit" : "Confirm Withdraw"}
                </button>
                <button
                  type="button"
                  className="btn btn-grey"
                  onClick={() => setModalMode(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{funds.availableMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{funds.usedMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{funds.availableCash.toFixed(2)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{funds.openingBalance.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{funds.payin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            {funds.hasCommodityAccount ? (
              <>
                <p style={{ color: "#4caf50", fontWeight: 500 }}>
                  Commodity account is active!
                </p>
                <p>Available commodity margin: ₹0.00</p>
              </>
            ) : (
              <>
                <p>You don't have a commodity account</p>
                <button
                  type="button"
                  className="btn btn-blue"
                  onClick={() => {
                    openCommodityAccount();
                    setFeedback("Commodity account activated!");
                  }}
                >
                  Open Account
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;
