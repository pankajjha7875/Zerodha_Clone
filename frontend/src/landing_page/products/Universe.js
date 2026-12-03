import React from "react";
import { useNavigate } from "react-router-dom";

const PARTNERS = [
  {
    name: "Zerodha Fund House",
    logo: "media/images/zerodhaFundhouse.png",
    desc: "Our asset management venture creating simple and transparent index and ETF funds.",
    url: "https://www.zerodhafundhouse.com/",
  },
  {
    name: "Sensibull",
    logo: "media/images/sensibullLogo.svg",
    desc: "Options trading platform that lets you create strategies, analyze positions, and examine data.",
    url: "https://sensibull.com/",
  },
  {
    name: "Streak",
    logo: "media/images/streakLogo.png",
    desc: "Systematic trading platform that allows you to create and backtest strategies without coding.",
    url: "https://www.streak.tech/",
  },
  {
    name: "smallcase",
    logo: "media/images/smallcaseLogo (1).png",
    desc: "Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.",
    url: "https://www.smallcase.com/",
  },
  {
    name: "GoldenPi",
    logo: "media/images/goldenpiLogo (1).png",
    desc: "Investment platform for bonds and debentures.",
    url: "https://goldenpi.com/",
  },
  {
    name: "Ditto",
    logo: "media/images/dittoLogo (1).png",
    desc: "Personalized advice on life and health insurance. No spam and no mis-selling.",
    url: "https://joinditto.in/",
  },
];

function Universe() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        {PARTNERS.map((partner) => (
          <div className="col-4 p-3 mt-5" key={partner.name}>
            <a
              href={partner.url}
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                style={{ maxHeight: "48px", objectFit: "contain" }}
              />
              <p className="text-small text-muted mt-3">{partner.desc}</p>
            </a>
          </div>
        ))}

        <button
          type="button"
          className="p-2 btn btn-primary fs-5 mb-5 mt-4"
          style={{ width: "20%", margin: "0 auto" }}
          onClick={() => navigate("/signup")}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
