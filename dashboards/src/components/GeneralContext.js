import React, { useState, useEffect } from "react";
import axios from "axios";
import BuyActionWindow from "./BuyActionWindow";

const INITIAL_FUNDS = {
  availableMargin: 4043.1,
  usedMargin: 3757.3,
  availableCash: 4043.1,
  openingBalance: 4043.1,
  payin: 4064.0,
  hasCommodityAccount: false,
};

const loadStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const GeneralContext = React.createContext({
  openBuyWindow: (uid, mode, price) => {},
  closeBuyWindow: () => {},
  orders: [],
  placeOrder: (order) => {},
  funds: INITIAL_FUNDS,
  addFunds: (amount) => {},
  withdrawFunds: (amount) => false,
  openCommodityAccount: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [orderMode, setOrderMode] = useState("BUY");
  const [selectedStockPrice, setSelectedStockPrice] = useState(0);

  const [orders, setOrders] = useState(() =>
    loadStored("zerodha_orders", [])
  );
  const [funds, setFunds] = useState(() =>
    loadStored("zerodha_funds", INITIAL_FUNDS)
  );

  useEffect(() => {
    try {
      localStorage.setItem("zerodha_orders", JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem("zerodha_funds", JSON.stringify(funds));
    } catch {
      // Ignore storage quota errors
    }
  }, [funds]);

  const handleOpenBuyWindow = (uid, mode = "BUY", price = 0) => {
    setSelectedStockUID(uid);
    setOrderMode(mode);
    setSelectedStockPrice(price);
    setIsBuyWindowOpen(true);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
    setSelectedStockPrice(0);
  };

  const placeOrder = async ({ name, qty, price, mode }) => {
    const parsedQty = Number(qty) || 1;
    const parsedPrice = Number(price) || 0;
    const newOrder = {
      id: Date.now(),
      name,
      qty: parsedQty,
      price: parsedPrice,
      mode,
      status: "EXECUTED",
      time: new Date().toLocaleTimeString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    const orderValue = parsedQty * parsedPrice;
    if (orderValue > 0) {
      setFunds((prev) => {
        if (mode === "BUY") {
          return {
            ...prev,
            usedMargin: +(prev.usedMargin + orderValue).toFixed(2),
            availableMargin: +Math.max(0, prev.availableMargin - orderValue).toFixed(2),
            availableCash: +Math.max(0, prev.availableCash - orderValue).toFixed(2),
          };
        }
        return {
          ...prev,
          availableMargin: +(prev.availableMargin + orderValue).toFixed(2),
          availableCash: +(prev.availableCash + orderValue).toFixed(2),
        };
      });
    }

    const api = (
      process.env.REACT_APP_API_URL || "http://localhost:3002"
    ).replace(/\/+$/, "");
    try {
      await axios.post(`${api}/newOrder`, {
        name,
        qty: parsedQty,
        price: parsedPrice,
        mode,
      });
    } catch {
      // Keep local order even if backend server is not running
    }
  };

  const addFunds = (amount) => {
    const val = Number(amount);
    if (!val || val <= 0) return false;
    setFunds((prev) => ({
      ...prev,
      availableMargin: +(prev.availableMargin + val).toFixed(2),
      availableCash: +(prev.availableCash + val).toFixed(2),
      payin: +(prev.payin + val).toFixed(2),
    }));
    return true;
  };

  const withdrawFunds = (amount) => {
    const val = Number(amount);
    if (!val || val <= 0 || val > funds.availableCash) return false;
    setFunds((prev) => ({
      ...prev,
      availableMargin: +(prev.availableMargin - val).toFixed(2),
      availableCash: +(prev.availableCash - val).toFixed(2),
    }));
    return true;
  };

  const openCommodityAccount = () => {
    setFunds((prev) => ({ ...prev, hasCommodityAccount: true }));
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        orders,
        placeOrder,
        funds,
        addFunds,
        withdrawFunds,
        openCommodityAccount,
      }}
    >
      {props.children}
      {isBuyWindowOpen && (
        <BuyActionWindow
          uid={selectedStockUID}
          mode={orderMode}
          initialPrice={selectedStockPrice}
        />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
