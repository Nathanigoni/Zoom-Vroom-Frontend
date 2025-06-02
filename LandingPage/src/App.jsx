import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SlideOne from "./components/SlideOne";
import SlideTwo from "./components/SlideTwo";
import SlideThree from "./components/SlideThree";
import SlideFour from "./components/SlideFour";
import Header from "./components/Header";
import Footer from "./components/Footer";

const slides = [<SlideOne />, <SlideTwo />, <SlideThree />];

export default function App() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-screen overflow-scroll relative">
      <Header />
      <SlideOne/>
      <SlideThree/>
      <SlideFour/>
      <SlideTwo/>
      <Footer/>
    </div>
  );
}