import React, { useState, useEffect } from "react";
import Hero from "./Hero";
import CreateTicket from "./CreateTicket";

function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showTicketsModal, setShowTicketsModal] = useState(false);
  const [ticketDescription, setTicketDescription] = useState("");
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [tickets, setTickets] = useState(() => {
    try {
      const raw = localStorage.getItem("zerodha_support_tickets");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("zerodha_support_tickets", JSON.stringify(tickets));
    } catch {
      // Ignore storage errors
    }
  }, [tickets]);

  const handleOpenTopic = (title, category = "Support") => {
    setSelectedTopic({ title, category });
    setTicketDescription("");
    setTicketSubmitted(false);
  };

  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (!ticketDescription.trim()) return;
    const newTicket = {
      id: `TKT-${Math.floor(100000 + Math.random() * 900000)}`,
      topic: selectedTopic.title,
      category: selectedTopic.category,
      description: ticketDescription.trim(),
      status: "Open",
      createdAt: new Date().toLocaleString(),
    };
    setTickets((prev) => [newTicket, ...prev]);
    setTicketSubmitted(true);
    setTicketDescription("");
  };

  return (
    <>
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenTopic={handleOpenTopic}
        onTrackTickets={() => setShowTicketsModal(true)}
        ticketCount={tickets.length}
      />
      <CreateTicket searchQuery={searchQuery} onSelectTopic={handleOpenTopic} />

      {selectedTopic && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
          onClick={() => setSelectedTopic(null)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{selectedTopic.title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setSelectedTopic(null)}
                ></button>
              </div>
              <div className="modal-body">
                <p className="text-muted small mb-2">
                  Category: {selectedTopic.category}
                </p>
                <p>
                  Need help with <strong>{selectedTopic.title}</strong>? Submit a
                  support ticket below and our team will respond promptly.
                </p>

                {ticketSubmitted ? (
                  <div className="alert alert-success">
                    Ticket created! You can view it under{" "}
                    <button
                      type="button"
                      className="btn btn-link p-0 align-baseline"
                      onClick={() => {
                        setSelectedTopic(null);
                        setShowTicketsModal(true);
                      }}
                    >
                      Track Tickets
                    </button>
                    .
                  </div>
                ) : (
                  <form onSubmit={handleCreateTicket}>
                    <div className="mb-3">
                      <label className="form-label">Describe your issue</label>
                      <textarea
                        className="form-control"
                        rows="3"
                        value={ticketDescription}
                        onChange={(e) => setTicketDescription(e.target.value)}
                        placeholder="Enter details about your query..."
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      Submit Ticket
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showTicketsModal && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
          onClick={() => setShowTicketsModal(false)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Your Support Tickets ({tickets.length})</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setShowTicketsModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                {tickets.length === 0 ? (
                  <p className="text-muted mb-0">
                    You have no open tickets yet. Click any topic on this page
                    to create one.
                  </p>
                ) : (
                  <ul className="list-group">
                    {tickets.map((t) => (
                      <li className="list-group-item" key={t.id}>
                        <div className="d-flex justify-content-between">
                          <strong>{t.topic}</strong>
                          <span className="badge bg-primary">{t.status}</span>
                        </div>
                        <p className="mb-1 small">{t.description}</p>
                        <small className="text-muted">
                          {t.id} • {t.createdAt}
                        </small>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SupportPage;
