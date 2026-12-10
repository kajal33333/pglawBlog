// import Travel from "@/app/components/travel/Travel";
// import React, { Suspense } from "react";

// const page = () => {
//   return (
//     <>
//       <Suspense>
//         <Travel />
//       </Suspense>
//     </>
//   );
// };

// export default page;


"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";


import Add_author from "@/app/components/authors/Add_authors";
import Authors from "@/app/components/authors/author";

function TravelPageContent() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type"); // "Edit", "View", ya undefined

  // Agar type "Edit" hai toh Add_Travel render hoga, warna default Travel component
  if (type === "Edit" || type === "Add" || type === "View") {
    return <Add_author type={type} />;
  }

  return <Authors />;
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TravelPageContent />
    </Suspense>
  );
}