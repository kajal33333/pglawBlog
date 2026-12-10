
'use client';

import React from 'react';
import Link from 'next/link';

export default function BlogPostGrid({ posts, getImageUrl }) {
  if (!posts || posts.length === 0) {
    return (
      <p className="text-stone-500 text-sm">
        No other posts available.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post) => (
        <div
          key={post.id || post._id || post.slug}
          className="flex flex-col group"
        >
          {/* POST IMAGE */}
          <div className="relative h-[220px] w-full  overflow-hidden shadow-sm bg-stone-200 mb-4">
            {getImageUrl(post.featuredImage) ? (
              <Link
                href={`/blog/${post.slug}`}
                className="block w-full h-full"
              >
                <img
                  src={getImageUrl(post.featuredImage)}
                  alt={post.title || 'Blog post'}
                  className="w-full h-full object-cover "
                />
              </Link>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-stone-500">
                No Image
              </div>
            )}
          </div>

          {/* POST TITLE */}
          <h3 className=" font-['Raleway',sans-serif] text-lg font-normal text-[#151515] tracking-tight group-hover:underline transition capitalize leading-[1.2] py-0">
            <Link href={`/blog/${post.slug}`}>
              {post.title}
            </Link>
          </h3>
        </div>
      ))}
    </div>
  );
}
