import React from 'react'

function BlogPostView({post}: any) {
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}

export default BlogPostView
