import React from "react";
import Header from "../components/giftnova/Header";
import HomeSections from "../components/giftnova/HomeSections";
import Footer from "../components/giftnova/Footer";

export default function Index() {
  return (
    <div className="min-h-screen text-foreground">
      {/* Top nav / hero */}
      <Header />
      {/* All landing sections */}
      <HomeSections />
      {/* Footer */}
      <Footer />
    </div>
  );
}
