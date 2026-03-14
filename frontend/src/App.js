import React from "react";
import "./App.css";
import { Toaster } from "./components/ui/sonner";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Products from "./components/Products";
import Ingredients from "./components/Ingredients";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Toaster position="top-right" />
      <Header />
      <Hero />
      <Benefits />
      <Products />
      <Ingredients />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
