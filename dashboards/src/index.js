import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import axios from "axios";
import "./index.css";
import Home from "./components/Home";
import RequireAuth from "./components/RequireAuth";

axios.defaults.withCredentials = true;
axios.defaults.baseURL = (
  process.env.REACT_APP_API_URL || "http://localhost:3002"
).replace(/\/+$/, "");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <RequireAuth>
        <Home />
      </RequireAuth>
    </BrowserRouter>
  </React.StrictMode>
);



// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import "./index.css";
// import Home from "./components/Home";
// import RequireAuth from "./components/RequireAuth";
// import axios from "axios";
// axios.defaults.withCredentials = true;
// axios.defaults.baseURL = process.env.REACT_APP_API_URL;
// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <RequireAuth>
//         <Home />
//       </RequireAuth>
//     </BrowserRouter>
//   </React.StrictMode>
// );
// console.log("INDEX FILE LOADED v2");




// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import axios from "axios";
// import "./index.css";
// import Home from "./components/Home";
// import RequireAuth from "./components/RequireAuth";

// axios.defaults.withCredentials = true;
// axios.defaults.baseURL = process.env.REACT_APP_API_URL;

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <RequireAuth>
//         <Home />
//       </RequireAuth>
//     </BrowserRouter>
//   </React.StrictMode>
// );







// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import axios from "axios";
// import './index.css';


// import RequireAuth from "./components/RequireAuth";
// import Home from "./components/Home";

// root.render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <RequireAuth>
//         <Routes>
//           <Route path="/*" element={<Home />} />
//         </Routes>
//       </RequireAuth>
//     </BrowserRouter>
//   </React.StrictMode>
// );

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
// <BrowserRouter>
//      <Routes>
//        <Route path='/*' element={<Home />} />
//       </Routes>
//    </BrowserRouter>
//   </React.StrictMode>
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

