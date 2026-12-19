// src/pages/HomePage.js
import Hero from "../components/Hero";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import Sections from '../components/Sections';


const HomePage = () => {

  return (
    <Layout>
      <Seo path="/" />

      <Hero />
      <Sections />
    </Layout>
  );
};

export default HomePage;
