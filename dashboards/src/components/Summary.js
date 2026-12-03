import React, { useContext } from "react";
import GeneralContext from "./GeneralContext";
import { useAuth } from "./RequireAuth";
import { holdings } from "../data/data";

const formatCompact = (n) => {
  if (Math.abs(n) >= 1000) {
    return `${(n / 1000).toFixed(2)}k`;
  }
  return n.toFixed(2);
};

const Summary = () => {
  const { funds } = useContext(GeneralContext);
  const { user } = useAuth();

  const investment = holdings.reduce((sum, s) => sum + s.avg * s.qty, 0);
  const currentValue = holdings.reduce((sum, s) => sum + s.price * s.qty, 0);
  const pnl = currentValue - investment;
  const pnlPct =
    investment > 0 ? ((pnl / investment) * 100).toFixed(2) : "0.00";

  return (
    <>
      <div className="username">
        <h6>Hi, {user?.name || "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatCompact(funds.availableMargin)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{formatCompact(funds.usedMargin)}</span>{" "}
            </p>
            <p>
              Opening balance{" "}
              <span>{formatCompact(funds.openingBalance)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={pnl >= 0 ? "profit" : "loss"}>
              {formatCompact(pnl)}{" "}
              <small>
                {pnl >= 0 ? "+" : ""}
                {pnlPct}%
              </small>{" "}
            </h3>
            <p>P&amp;L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatCompact(currentValue)}</span>{" "}
            </p>
            <p>
              Investment <span>{formatCompact(investment)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
