import ContactUsList from "@/app/components/ContactUs/ContactUsList";
import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <ContactUsList />
      </Suspense>
    </>
  );
};

export default page;
