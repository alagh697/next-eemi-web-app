import React from "react";
import Header from "./Header";
import Footer from "./Footer";

function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <main className="pt-24 flex-1 bg-stone-800 text-stone-200 font-body">
        {children}
      </main>
      <Footer />
    </>
  );
}

export default BlogLayout;
