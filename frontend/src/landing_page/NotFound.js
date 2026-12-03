import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">404 Not Found</h1>
        <p>We couldn’t find the page you were looking for.</p>
        <div>
          <Link to="/" className="btn btn-primary mt-3">
            Go to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
