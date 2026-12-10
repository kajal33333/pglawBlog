import CustomizedItineraries from "@/app/components/CustomizedItineraries/CustomizedItineraries";
import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <CustomizedItineraries />
      </Suspense>
    </>
  );
};

export default page;
