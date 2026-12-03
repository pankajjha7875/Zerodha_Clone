import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const dashboardUrl =
    process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

  return (
    <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col">
            <img
              src="media/images/logo (1).svg"
              alt="Zerodha Logo"
              style={{ width: "50%" }}
              className="mb-4"
            />
            <p className="text-muted pb-2 fs-10">
              &copy; 2010 - 2026, Not Zerodha Broking Ltd. All rights reserved.
            </p>
            <div className="d-flex gap-4 mb-3">
              <a
                href="https://twitter.com/zerodhaonline"
                target="_blank"
                rel="noreferrer"
                className="social-icon text-muted"
                aria-label="Twitter"
              >
                <i className="fa fa-twitter"></i>
              </a>
              <a
                href="https://facebook.com/zerodha"
                target="_blank"
                rel="noreferrer"
                className="social-icon text-muted"
                aria-label="Facebook"
              >
                <i className="fa fa-facebook"></i>
              </a>
              <a
                href="https://instagram.com/zerodhaonline"
                target="_blank"
                rel="noreferrer"
                className="social-icon text-muted"
                aria-label="Instagram"
              >
                <i className="fa fa-instagram"></i>
              </a>
              <a
                href="https://linkedin.com/company/zerodha"
                target="_blank"
                rel="noreferrer"
                className="social-icon text-muted"
                aria-label="LinkedIn"
              >
                <i className="fa fa-linkedin"></i>
              </a>
            </div>
          </div>
          <div className="col">
            <p>Company</p>
            <Link to="/about" className="text-decoration-none text-muted">
              About
            </Link>
            <br />
            <Link to="/product" className="text-decoration-none text-muted">
              Products
            </Link>
            <br />
            <Link to="/pricing" className="text-decoration-none text-muted">
              Pricing
            </Link>
            <br />
            <a
              href="https://zerodha.com/refer/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Referral programme
            </a>
            <br />
            <a
              href="https://careers.zerodha.com/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Careers
            </a>
            <br />
            <a
              href="https://zerodha.tech/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Zerodha.tech
            </a>
            <br />
            <a
              href="https://zerodha.com/media/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Press &amp; media
            </a>
            <br />
            <a
              href="https://zerodha.com/cares/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Zerodha cares (CSR)
            </a>
            <br />
          </div>
          <div className="col">
            <p>Support</p>
            <Link to="/support" className="text-decoration-none text-muted">
              Contact
            </Link>
            <br />
            <Link to="/support" className="text-decoration-none text-muted">
              Support portal
            </Link>
            <br />
            <a
              href="https://zerodha.com/z-connect/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Z-Connect blog
            </a>
            <br />
            <Link to="/pricing" className="text-decoration-none text-muted">
              List of charges
            </Link>
            <br />
            <a
              href="https://zerodha.com/resources/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Downloads &amp; resources
            </a>
            <br />
          </div>
          <div className="col">
            <p>Account</p>
            <Link to="/signup" className="text-decoration-none text-muted">
              Open an account
            </Link>
            <br />
            <a
              href={`${dashboardUrl}/funds`}
              className="text-decoration-none text-muted"
            >
              Fund transfer
            </a>
            <br />
            <a
              href="https://zerodha.com/60-day-challenge/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              60 day challenge
            </a>
            <br />
          </div>
        </div>
        <div className="mt-5 text-muted" style={{ fontSize: "14px" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE​ &amp;​ BSE – SEBI Registration
            no.: INZ000031633 CDSL: Depository services through Zerodha
            Securities Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015
            Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025 –
            SEBI Registration no.: INZ000038238 Registered Address: Zerodha
            Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence
            Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka,
            India. For any complaints pertaining to securities broking please
            write to complaints@zerodha.com, for DP related to dp@zerodha.com.
            Please ensure you carefully read the Risk Disclosure Document as
            prescribed by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please{" "}
            <Link to="/support">create a ticket here</Link>.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <a
              href="https://nseindia.com/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              NSE
            </a>
            <a
              href="https://www.bseindia.com/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              BSE
            </a>
            <a
              href="https://www.mcxindia.com/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              MCX
            </a>
            <a
              href="https://mseindia.com/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              MSEI
            </a>
            <a
              href="https://zerodha.com/terms-and-conditions/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted"
            >
              Terms &amp; conditions
            </a>
            <a
              href="https://zerodha.com/policies-and-procedures/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              Policies &amp; procedures
            </a>
            <a
              href="https://zerodha.com/privacy-policy/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              Privacy policy
            </a>
            <a
              href="https://zerodha.com/disclosure/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              Disclosure
            </a>
            <a
              href="https://zerodha.com/investor-attention/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              For investor's attention
            </a>
            <a
              href="https://zerodha.com/tos/investor-charter/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              Investor charter
            </a>
            <a
              href="https://zerodha.com/sitemap/"
              target="_blank"
              rel="noreferrer"
              className="text-decoration-none text-muted footer-link"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
