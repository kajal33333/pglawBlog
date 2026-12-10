import Media from "@/app/components/media/media";

import React, { Suspense } from "react";

const page = () => {
  return (
    <>
      <Suspense>
        <Media />
      </Suspense>
    </>
  );
};

export default page;
