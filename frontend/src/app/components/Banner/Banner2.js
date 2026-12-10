import { Fileurl } from "@/utils/constants";
import React from "react";

const Banner2 = ({ title, header, banner, forceImage = false }) => {
  return (
    <div className="banner inner-banner relative responsible_banner">
      <div className="single-item">
        <div
          className="bg-slider"
          style={{ backgroundImage: `url('${forceImage?'':Fileurl}${banner}')` }}
        >
          <div className="col-sm-12">
            <div className="banner-text">
              <div className="banner-bottom yello-bg-text">
                <div className="destination-titel destination-place">
                  <div className="yellow-bg-border"></div>
                  <h2 className="destination-name text-black">{header}</h2>
                </div>
              </div>
              <div className="banner-content-interst">
                A COMMITMENT
                <br />
                TO SUSTAINABLE TOURISM
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner2;
