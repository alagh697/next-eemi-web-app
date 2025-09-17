import { posts } from '@/data/posts';
import BlogPostView from '@/views/BlogPostView'
import React from 'react'

function BlogPost({ params }: any) {
  const post = posts.find((p) => p.id === params.id);

  if (!post) {
    return <h1>Article introuvable 😢</h1>;
  }
    return (
    <BlogPostView post={post}/>
  )
}

export default BlogPost
