// src/pages/MoodboardPage.js
import React from "react";
import Moodboard from "../components/Moodboard";
import Seo from "../components/Seo";
import Layout from "../layout/Layout";

const MoodboardPage = () => {
  return (
    <Layout>
      <Seo path="/moodboard" />
      <Moodboard />
    </Layout>
  );
};

export default MoodboardPage;
