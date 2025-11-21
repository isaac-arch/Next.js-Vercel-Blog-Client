import Link from 'next/link';
import React from 'react';

export default function PostCard({ post }: { post: any }){
  return (
    <article className="post-card">
      <h3><Link href={`/post/${post.slug}`}><a dangerouslySetInnerHTML={{ __html: post.title.rendered }} /></Link></h3>
      <div className="excerpt" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }} />
    </article>
  );
}