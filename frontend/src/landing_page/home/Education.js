import React from "react";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img
            src="media/images/education (1).svg"
            alt="Market education"
            style={{ width: "80%" }}
          />
        </div>
        <div className="col-6 mt-5">
          <h1 className="mb-3 fs-2">Free and open market education</h1>
          <p>
            Varsity, the largest online stock market education book in the world
            <br /> covering everything from the basics to advanced trading.
          </p>
          <a
            href="https://zerodha.com/varsity/"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none" }}
          >
            Varsity →
          </a>
          <p className="mt-5">
            TradingQ&amp;A, the most active trading and investment community in
            <br /> India for all your market related queries.
          </p>
          <a
            href="https://tradingqna.com/"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none" }}
          >
            TradingQ&amp;A →
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
