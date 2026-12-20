// src/pages/HomePage.js
import Hero from "../components/Hero";
import Layout from "../layout/Layout";
import Seo from "../components/Seo";
import Sections from '../components/Sections';
import HomeIntro from '../components/HomeIntro';


const HomePage = () => {

  return (
    <Layout>
      <Seo path="/" />

      <Hero />
      <HomeIntro />
      <Sections />
    </Layout>
  );
};

export default HomePage;
