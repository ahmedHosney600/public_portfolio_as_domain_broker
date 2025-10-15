import React, { useContext, useEffect } from "react";
import { ThemeContext } from "../themeProvider";
import { contactLinks } from "../constants";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import heroPhoto from "/media/ahmed-profile.jpg";
import cloud from "/media/cloudBg.png";
import cloudDark from "/media/cloudDark.png";
import { useWindowWidth } from "../hooks/useWindowWidth";

const Home = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;
  const background = darkMode ? cloud : cloudDark;
  const width = useWindowWidth();
  useEffect(() => {
    console.log(width);
  }, [width]);
  const HeroImageComponent = (
    <>
      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex justify-center w-full md:w-1/2 mb-10 md:mb-0"
      >
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl ring-4 ring-blue-500/40">
          <img
            src={heroPhoto}
            alt="Ahmed portrait"
            className="w-full h-full object-cover object-center object-top" // ✅ change from object-top → object-center
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-transparent to-transparent" />
        </div>

        {/* Floating glow */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: 5,
            ease: "easeInOut",
          }}
          className="absolute bottom-4 right-4 w-24 h-24 bg-blue-500/30 blur-3xl rounded-full"
        />
      </motion.div>
    </>
  );
  return (
    <section
      id="home"
      name="home"
      className="relative overflow-hidden min-h-screen flex flex-col justify-center pt-24 md:pt-16 items-center min-h-[80vh]" // ✅ top padding ensures no cropping
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay gradient */}
      <div
        className={`absolute inset-0 ${
          darkMode
            ? "bg-gradient-to-b from-white/90 via-white/70 to-transparent"
            : "bg-gradient-to-b from-gray-900/90 via-gray-900/60 to-transparent"
        }`}
      />

      {/* Main container */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-10">
        {width <= 768 && HeroImageComponent}
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 text-center md:text-left pt-8"
        >
          <h1
            className={`text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight ${
              darkMode ? "text-gray-900" : "text-white"
            }`}
          >
            Hi, I’m <span className="text-blue-500">Ahmed</span>
            <br />
            <span className="block text-blue-500 mt-2">
              <TypeAnimation
                sequence={[
                  "Domain Broker & Investor",
                  1000,
                  "Digital Real-Estate Strategist",
                  1000,
                ]}
                wrapper="span"
                speed={30}
                repeat={Infinity}
              />
            </span>
          </h1>

          <p
            className={`mt-6 text-lg md:text-xl leading-relaxed ${
              darkMode ? "text-gray-700" : "text-gray-200"
            }`}
          >
            I acquire, develop, broker, and trade premium domain names. I help
            individuals and companies secure the digital assets that define
            their online identity — and turn domain portfolios into profit.
          </p>

          {/* Contact icons */}
          <div className="flex justify-center md:justify-start mt-8 space-x-6">
            {contactLinks.map((el, idx) => (
              <motion.a
                key={idx}
                href={el.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                className="transition-transform"
              >
                <img src={el.url} alt={el.name} className="w-8 h-8" />
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="pb-8 mt-10 flex justify-center md:justify-start">
            <a
              href="https://www.atom.com/domain-portfolio/ahmedhosney/2934148"
              target="_blank"
              className="cursor-pointer inline-block px-10 py-4 text-lg font-semibold rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-all shadow-md hover:shadow-blue-400/40"
            >
              Get Your Next Domain
            </a>
          </div>
        </motion.div>
        {width > 768 && HeroImageComponent}
      </div>
    </section>
  );
};

export default Home;
