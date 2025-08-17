import React from "react";
import ReactDOM from "react-dom/client";
import RestroHeader from "./src/RestroHeader/restroheader";
import RestroContainer from "./src/RestroContainer/restrocontainer";

const Footer = () => {
  return (
    <>
      <div className="footer common">This is the Footer component.</div>
    </>
  );
};

const App = () => {
  return (
    <div className="container">
      <RestroHeader />
      <RestroContainer />
      {/* <Footer /> */}
    </div>
  );
};

const reactRoot = ReactDOM.createRoot(document.getElementById("root"));
reactRoot.render(<App />);
