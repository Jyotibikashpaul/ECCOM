import React from "react";
import Header from "./Header";
import Footer from "./Footer"
import { Helmet } from "react-helmet"
function Layout({ children, title, description, keywords, author }) {
  return (
    <>
      <Helmet>
        <meta charSet="UTF-8" />
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content={author} />
        <title>{title}</title>
      </Helmet>
      <Header></Header>
      <main style={{ minHeight: "71.5vh" }}>
        {children}
      </main>
      <Footer></Footer>
    </>
  );
}
Layout.defaultProps={
  title:"Shopper app - shop now",
  description:"mern stack",
  keywords:" mern node react mongodb",
  author:"JBP"
  
}

export default Layout;
