import React, { useState, useContext } from "react";
import GeneralContext from "./GeneralContext";
import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const WatchList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [analyticsStock, setAnalyticsStock] = useState(null);
  const [moreStock, setMoreStock] = useState(null);
  const [alertPrice, setAlertPrice] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const generalContext = useContext(GeneralContext);

  const filteredWatchlist = watchlist.filter((stock) =>
    stock.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const chartStocks =
    filteredWatchlist.length > 0 ? filteredWatchlist : watchlist;

  const data = {
    labels: chartStocks.map((subArray) => subArray.name),
    datasets: [
      {
        label: "Price",
        data: chartStocks.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const handleOpenMore = (stock) => {
    setMoreStock(stock);
    setAlertPrice(String(stock.price));
    setAlertMessage("");
  };

  const handleSetAlert = (e) => {
    e.preventDefault();
    if (!alertPrice) return;
    setAlertMessage(
      `Price alert set for ${moreStock.name} at ₹${Number(alertPrice).toFixed(2)}`
    );
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts">{filteredWatchlist.length} / 50</span>
      </div>

      <ul className="list">
        {filteredWatchlist.length === 0 ? (
          <li className="empty-watchlist">No matching instruments found.</li>
        ) : (
          filteredWatchlist.map((stock) => (
            <WatchListItem
              stock={stock}
              key={stock.name}
              onAnalytics={() => setAnalyticsStock(stock)}
              onMore={() => handleOpenMore(stock)}
            />
          ))
        )}
      </ul>

      <DoughnutChart data={data} />

      {analyticsStock && (
        <div className="modal-backdrop" onClick={() => setAnalyticsStock(null)}>
          <div className="dashboard-modal" onClick={(e) => e.stopPropagation()}>
            <h4>{analyticsStock.name} — Analytics</h4>
            <div className="analytics-stats">
              <div>
                <span>Last Traded Price</span>
                <strong>₹{analyticsStock.price.toFixed(2)}</strong>
              </div>
              <div>
                <span>Day Change</span>
                <strong className={analyticsStock.isDown ? "down" : "up"}>
                  {analyticsStock.percent}
                </strong>
              </div>
              <div>
                <span>Est. Day High</span>
                <strong>₹{(analyticsStock.price * 1.02).toFixed(2)}</strong>
              </div>
              <div>
                <span>Est. Day Low</span>
                <strong>₹{(analyticsStock.price * 0.98).toFixed(2)}</strong>
              </div>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-blue"
                onClick={() => {
                  const s = analyticsStock;
                  setAnalyticsStock(null);
                  generalContext.openBuyWindow(s.name, "BUY", s.price);
                }}
              >
                Buy {analyticsStock.name}
              </button>
              <button
                type="button"
                className="btn btn-orange"
                onClick={() => {
                  const s = analyticsStock;
                  setAnalyticsStock(null);
                  generalContext.openBuyWindow(s.name, "SELL", s.price);
                }}
              >
                Sell {analyticsStock.name}
              </button>
              <button
                type="button"
                className="btn btn-grey"
                onClick={() => setAnalyticsStock(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {moreStock && (
        <div className="modal-backdrop" onClick={() => setMoreStock(null)}>
          <div className="dashboard-modal" onClick={(e) => e.stopPropagation()}>
            <h4>{moreStock.name} — Options & Depth</h4>
            <div className="analytics-stats">
              <div>
                <span>Bid Price</span>
                <strong>₹{(moreStock.price - 0.15).toFixed(2)}</strong>
              </div>
              <div>
                <span>Ask Price</span>
                <strong>₹{(moreStock.price + 0.15).toFixed(2)}</strong>
              </div>
            </div>
            <form onSubmit={handleSetAlert} className="alert-form">
              <label htmlFor="alert-price">Set Price Alert (₹)</label>
              <div className="alert-input-row">
                <input
                  id="alert-price"
                  type="number"
                  step="0.05"
                  value={alertPrice}
                  onChange={(e) => setAlertPrice(e.target.value)}
                />
                <button type="submit" className="btn btn-blue">
                  Set Alert
                </button>
              </div>
            </form>
            {alertMessage && <p className="success-msg">{alertMessage}</p>}
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-grey"
                onClick={() => setMoreStock(null)}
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

export default WatchList;

const WatchListItem = ({ stock, onAnalytics, onMore }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
    >
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>

      {showWatchlistActions && (
        <WatchListActions
          stock={stock}
          onAnalytics={onAnalytics}
          onMore={onMore}
        />
      )}
    </li>
  );
};

const WatchListActions = ({ stock, onAnalytics, onMore }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(stock.name, "BUY", stock.price);
  };

  const handleSellClick = () => {
    generalContext.openBuyWindow(stock.name, "SELL", stock.price);
  };

  return (
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button type="button" className="buy" onClick={handleBuyClick}>
            Buy
          </button>
        </Tooltip>

        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button type="button" className="sell" onClick={handleSellClick}>
            Sell
          </button>
        </Tooltip>

        <Tooltip
          title="Analytics (A)"
          placement="top"
          arrow
          TransitionComponent={Grow}
        >
          <button type="button" className="action" onClick={onAnalytics}>
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>

        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button type="button" className="action" onClick={onMore}>
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
};
