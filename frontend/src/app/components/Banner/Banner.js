import { Fileurl } from "@/utils/constants";
import React from "react";

const Banner = ({ title, header, banner, forceImage = false,length,sustainable=false }) => {
  return (
    <div
      className="banner-sec w-full h-[500px] lg:h-[757px] bg-cover bg-center bg-black relative"
      style={{
        backgroundImage: `url('${forceImage ? "" : Fileurl}${banner}')`,
      }}
    >
      <div className="banner-bottom">
        <div className="destination-place">
          {title && <h3>{title}</h3>}
          <h2 className="destination-name">{header}</h2>
          {title=="Itineraries" && <h3 style={{color:"white", backgroundColor:"#333"}}>{length-1} nights / {length} days</h3>}
        </div>
      </div>
      {
        sustainable==true && <div className="banner-content-interst">A COMMITMENT<br/>TO SUSTAINABLE TOURISM</div>
      }
      
    </div>
   
  );
};

export default Banner;
