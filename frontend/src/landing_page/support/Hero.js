import React from "react";

function Hero({
  searchQuery = "",
  onSearchChange = () => {},
  onOpenTopic = () => {},
  onTrackTickets = () => {},
  ticketCount = 0,
}) {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <button
          type="button"
          className="btn btn-link text-white p-0"
          onClick={onTrackTickets}
        >
          Track Tickets ({ticketCount})
        </button>
      </div>
      <div className="row p-5 m-3">
        <div className="col-6 p-3">
          <h1 className="fs-3">
            Search for an answer or browse help topics to create a ticket
          </h1>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Eg. how do I activate F&O"
          />
          <div className="d-flex flex-wrap gap-3 mt-3">
            {[
              "Track account opening",
              "Track segment activation",
              "Intraday margins",
              "Kite user manual",
            ].map((item) => (
              <button
                key={item}
                type="button"
                className="btn btn-link text-white p-0"
                onClick={() => onOpenTopic(item, "Quick Links")}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="col-6 p-3">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>
              <button
                type="button"
                className="btn btn-link text-white p-0 text-start"
                onClick={() =>
                  onOpenTopic(
                    "Current Takeovers and Delisting - January 2024",
                    "Featured"
                  )
                }
              >
                Current Takeovers and Delisting - January 2024
              </button>
            </li>
            <li>
              <button
                type="button"
                className="btn btn-link text-white p-0 text-start"
                onClick={() =>
                  onOpenTopic(
                    "Latest Intraday leverages - MIS & CO",
                    "Featured"
                  )
                }
              >
                Latest Intraday leverages - MIS &amp; CO
              </button>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
