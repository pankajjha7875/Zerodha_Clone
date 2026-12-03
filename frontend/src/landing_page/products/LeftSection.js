import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src={imageURL} alt={productName} />
        </div>
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDesription}</p>
          <div>
            <a
              href={tryDemo}
              target={tryDemo.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              Try Demo{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
            <a
              href={learnMore}
              target={learnMore.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              style={{ marginLeft: "50px", textDecoration: "none" }}
            >
              Learn More{" "}
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay} target="_blank" rel="noreferrer">
              <img
                src="media/images/googlePlayBadge (1).svg"
                alt="Get it on Google Play"
              />
            </a>
            <a href={appStore} target="_blank" rel="noreferrer">
              <img
                src="media/images/appstoreBadge (1).svg"
                alt="Download on App Store"
                style={{ marginLeft: "50px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
