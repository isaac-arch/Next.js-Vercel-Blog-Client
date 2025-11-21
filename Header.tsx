import Link from 'next/link';
import React from 'react';

export default function Header(){
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/"><a className="brand">DR WEB BLOG</a></Link>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/login">Login</Link>
        </nav>
      </div>
    </header>
  );
}