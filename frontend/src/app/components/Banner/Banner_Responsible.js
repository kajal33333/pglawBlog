import { Fileurl } from "@/utils/constants";
import React from "react";

const Banner_Responsible = ({ title, header, banner, forceImage = false }) => {
  return (
    <div className="banner inner-banner relative responsible_banner">
      <div className="single-item">
        <div
          className="bg-slider"
          style={{ backgroundImage: `url('${forceImage?'':Fileurl}${banner}')` }}
        >
          <div className="col-sm-12">
            <div className="banner-text responsible_banner">
              <div className="banner-bottom yello-bg-text responsible_head">
                <div className="destination-titel destination-place">
                  <div className="yellow-bg-border"></div>
                  <h2 className="destination-name text-black m-0">{header}</h2>
                </div>
              </div>
              {/* <div className="banner-content-interst">
                A COMMITMENT
                <br />
                TO SUSTAINABLE TOURISM
              </div> */}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner_Responsible;
