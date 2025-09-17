import Link from 'next/link'
import React from 'react'

function BlogView({posts}: any) {
  return (
    <div
    className='w-11/12 mx-auto flex flex-col pt-28'
    >
        <h1 className='text-4xl uppercase font-bold'>
            {`Les actualités de Burgerito`}
        </h1>
      <ul className='flex flex-wrap gap-4'>
        {posts && posts.length > 0 &&
        posts.map((post:any) =>
        <li key={post.id}>
            <Link
            href={`/blog/${post.id}`}
            className='border border-stone-200/50 rounded-2xl p-4 flex flex-col justify-center items-center text-stone-200'
            >
             {post.title}
            </Link>
           
        </li>
        )
        }
      </ul>
    </div>
  )
}

export default BlogView
