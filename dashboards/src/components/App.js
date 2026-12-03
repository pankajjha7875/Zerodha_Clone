import React, { useState } from "react";

const APPS_LIST = [
  {
    name: "Console",
    tag: "Backoffice",
    description:
      "The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.",
    url: "https://console.zerodha.com/",
  },
  {
    name: "Coin",
    tag: "Mutual Funds",
    description:
      "Buy direct mutual funds online, commission-free, delivered directly to your Demat account.",
    url: "https://coin.zerodha.com/",
  },
  {
    name: "Kite Connect API",
    tag: "Developer APIs",
    description:
      "Build powerful trading platforms and experiences with super simple HTTP/JSON APIs.",
    url: "https://kite.trade/",
  },
  {
    name: "Varsity",
    tag: "Education",
    description:
      "Free and open stock market and financial education covering basics to advanced trading.",
    url: "https://zerodha.com/varsity/",
  },
  {
    name: "Sensibull",
    tag: "Options Trading",
    description:
      "Options trading platform to create strategies, analyze positions, and track open interest.",
    url: "https://sensibull.com/",
  },
  {
    name: "Smallcase",
    tag: "Thematic Investing",
    description:
      "Thematic investment platform that helps you invest in diversified portfolios of stocks and ETFs.",
    url: "https://www.smallcase.com/",
  },
];

const App = () => {
  const [selectedApp, setSelectedApp] = useState(null);

  return (
    <div className="apps-page">
      <h3 className="title">Apps ({APPS_LIST.length})</h3>
      <div className="apps-grid">
        {APPS_LIST.map((item) => (
          <div className="app-card" key={item.name}>
            <div className="app-card-header">
              <h4>{item.name}</h4>
              <span className="app-tag">{item.tag}</span>
            </div>
            <p>{item.description}</p>
            <div className="app-card-actions">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-blue"
              >
                Open {item.name}
              </a>
              <button
                type="button"
                className="btn btn-grey"
                onClick={() => setSelectedApp(item)}
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedApp && (
        <div className="modal-backdrop" onClick={() => setSelectedApp(null)}>
          <div className="dashboard-modal" onClick={(e) => e.stopPropagation()}>
            <h4>{selectedApp.name}</h4>
            <p className="modal-subtitle">{selectedApp.tag}</p>
            <p>{selectedApp.description}</p>
            <div className="modal-actions">
              <a
                href={selectedApp.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-blue"
              >
                Launch
              </a>
              <button
                type="button"
                className="btn btn-grey"
                onClick={() => setSelectedApp(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
