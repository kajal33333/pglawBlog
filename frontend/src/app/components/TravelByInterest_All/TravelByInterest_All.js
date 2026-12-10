"use client";
import React, { useEffect, useState } from "react";
import Banner from "../Banner/Banner";
import { Fileurl } from "@/utils/constants";
import Link from "next/link";
import axiosInstance from "@/utils/axiosInstance";

const TravelByInterest_All = ({tbi}) => {
  const instance = axiosInstance();
  const [travelInterests, setTravelInterests] = useState([]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const travelByInterestResponse = await instance.get(
          "/travelByInterests?getAll=true"
        );
        // const destinationsResponse = await instance.get(
        //   "/destinations/menu"
        // );
        if(tbi){
          const filter=travelByInterestResponse.data.data.filter(item=>item.wildlife_tour==false)
        setTravelInterests(filter || []);
        }
        else{
          const filter=travelByInterestResponse.data.data.filter(item=>item.wildlife_tour==true)
        setTravelInterests(filter || []);
        }
        // setDestinations(destinationsResponse.data.data || []);
      } catch (error) {
        console.log("Error fetching options", error);
      }
    };
    fetchOptions();
  }, []);

  return (
    <>
      <Banner
        header={tbi ? "Travel By Interest" :"Wildlife Tours"}
        banner={tbi ? "/assets/images/banners/mb.jpg" : "/assets/images/banners/wildmain.jpg"}
        forceImage={true}
      />
      <div className="section-destination-place row">
        {travelInterests?.map((item, index) => (
          <div key={index} className="col-lg-3 col-md-4 col-sm-6 col-xs-6">
            <div className="destination-place">
              <Link
                href={`/travel_by_interest/${item?.slug}`}
                className="img-responsive active-and-adventure"
              >
                <div className="destination-place-img">
                  <img
                    className="img-responsive"
                    src={`${Fileurl}${item?.card_image}`}
                  />
                </div>
                <div className="destination-place-name">
                  <h4>{item?.name}</h4>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default TravelByInterest_All;
