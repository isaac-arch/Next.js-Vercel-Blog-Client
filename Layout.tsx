import React from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';
import '../styles/globals.css';

const Layout: React.FC<{ children: React.ReactNode; title?: string }>= ({ children, title='DR WEB BLOG' }) => {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>
      <Header />
      <main className="container">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;