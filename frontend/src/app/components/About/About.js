import React from "react";
import parse from "html-react-parser";

const About = ({about,desc}) => {
  return (
    <div>
        <div className="itineraries-text destination-content about_bhutan">
          <div className="container">
            <h3>{about}</h3>
            <div className="itineraries-content">
              <p>
                {parse(desc)}
              </p>
              
            </div>
        
          </div>
        </div>

    </div>
  );
};

export default About;