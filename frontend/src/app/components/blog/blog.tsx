// 'use client';

// import BlogPage from '../Carousel/Carousel';

// export default function Page() {
//   return <BlogPage />;
// }

import { Suspense } from 'react';
import BlogPage from '../Carousel/Carousel';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading blog...</div>}>
      <BlogPage />
    </Suspense>
  );
}