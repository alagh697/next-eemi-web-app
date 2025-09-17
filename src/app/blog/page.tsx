import BlogView from '@/views/BlogView'
import React from 'react'

async function Blog() {
    const posts = await getPosts();
  return (
    <BlogView posts={posts}/>
  )
}

export default Blog

async function getPosts() {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store", // pour recharger à chaque fois en dev
  });

  if (!res.ok) {
    throw new Error("Erreur lors du fetch des posts");
  }

  return res.json();
}