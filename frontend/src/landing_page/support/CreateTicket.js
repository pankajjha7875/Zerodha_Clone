import React from "react";

const TICKET_CATEGORIES = [
  {
    title: "Account Opening",
    icon: "fa fa-plus-circle",
    links: [
      "Online Account Opening",
      "Offline Account Opening",
      "Company, Partnership and HUF Account",
      "NRI Account Opening",
      "Charges at Zerodha",
      "Zerodha IDFC FIRST Bank 3-in-1 Account",
      "Getting Started",
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa fa-user",
    links: [
      "Login credentials",
      "Your Profile",
      "Account modification and segment addition",
      "CMR & DP ID",
      "Nomination",
      "Transfer and conversion of shares",
    ],
  },
  {
    title: "Trading and Markets",
    icon: "fa fa-bar-chart",
    links: [
      "Trading FAQs",
      "Kite",
      "Margins",
      "Product and order types",
      "Corporate actions",
      "Kite features",
    ],
  },
  {
    title: "Funds",
    icon: "fa fa-credit-card",
    links: [
      "Fund withdrawal",
      "Adding funds",
      "Adding bank accounts",
      "eMandates",
    ],
  },
  {
    title: "Console",
    icon: "fa fa-circle-o-notch",
    links: [
      "IPO",
      "Portfolio",
      "Funds statement",
      "Profile",
      "Reports",
      "Referral program",
    ],
  },
  {
    title: "Coin",
    icon: "fa fa-circle-thin",
    links: [
      "Understanding mutual funds and Coin",
      "Coin app",
      "Coin web",
      "Transactions and reports",
      "National Pension Scheme (NPS)",
    ],
  },
];

function CreateTicket({ searchQuery = "", onSelectTopic = () => {} }) {
  const q = searchQuery.trim().toLowerCase();

  const filteredCategories = TICKET_CATEGORIES.map((cat) => ({
    ...cat,
    links: q
      ? cat.links.filter(
          (link) =>
            link.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        )
      : cat.links,
  })).filter((cat) => cat.links.length > 0);

  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>
        {filteredCategories.length === 0 ? (
          <p className="text-muted mt-4">
            No support topics match "{searchQuery}".
          </p>
        ) : (
          filteredCategories.map((cat) => (
            <div className="col-4 p-5 mt-2 mb-2" key={cat.title}>
              <h4>
                <i className={cat.icon} aria-hidden="true"></i> {cat.title}
              </h4>
              {cat.links.map((link) => (
                <div key={link}>
                  <button
                    type="button"
                    className="btn btn-link p-0 text-start text-decoration-none"
                    style={{ lineHeight: "2.5" }}
                    onClick={() => onSelectTopic(link, cat.title)}
                  >
                    {link}
                  </button>
                </div>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CreateTicket;
