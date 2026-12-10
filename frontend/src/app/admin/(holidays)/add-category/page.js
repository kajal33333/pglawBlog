
import React, { Suspense } from "react";
import Add_Category from "@/app/components/category/Add_category";

const Page = () => {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <Add_Category type="Add" />
    </Suspense>
  );
};

export default Page;
