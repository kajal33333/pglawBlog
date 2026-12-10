import RequestedItineraries from "@/app/components/RequestedItineraires/RequestedItineraries";
import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <RequestedItineraries />
      </Suspense>
    </>
  );
};

export default page;
