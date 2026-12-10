import Itineraries from "@/app/components/itineraries/Itineraries";
import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <Itineraries />
      </Suspense>
    </>
  );
};

export default page;
