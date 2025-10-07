import React, { useContext } from "react";
import { ThemeContext } from "../themeProvider";
import { motion } from "framer-motion";

const About = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;

  const strengths = [
    {
      boldText: "Strong track record",
      normalText: "in domain valuations, negotiations, and deals.",
    },
    {
      boldText: "Extensive network",
      normalText: "in domain and brand communities.",
    },
    {
      boldText: "Expertise",
      normalText: "in domain monetization, development, and transfers.",
    },
    {
      boldText: "Transparent, client-centric approach",
      normalText: "focused on maximizing value.",
    },
  ];

  return (
    <section
      id="about"
      className={`${
        darkMode ? "bg-white text-gray-800" : "bg-gray-900 text-white"
      } py-24`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-bold text-center"
        >
          About Me
        </motion.h2>

        {/* Intro Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-lg md:text-xl leading-relaxed"
        >
          <h3 className="text-3xl font-semibold text-blue-500 mb-6 text-center md:text-left">
            A bit about me
          </h3>

          {/* <p className="text-justify dark:text-gray-300">
            I’m a domain broker and investor with a deep understanding of domain
            markets, valuation, acquisitions, and monetization strategies. Over
            the years, I’ve built and managed a curated portfolio of premium
            domains and facilitated high-value domain transactions for clients
            across industries.
          </p> */}
          <p className="text-justify text-gray-800 dark:text-gray-200 md:text-gray-700 md:dark:text-gray-300">
            I’m a domain broker and investor with a deep understanding of domain
            markets, valuation, acquisitions, and monetization strategies. Over
            the years, I’ve built and managed a curated portfolio of premium
            domains and facilitated high-value domain transactions for clients
            across industries.
          </p>

          {/* Strengths List */}
          <ul className="mt-8 space-y-4 pl-4 border-l-4 border-blue-500">
            {strengths.map((item, i) => (
              <li
                key={i}
                className="flex items-start space-x-3 text-gray-700 dark:text-gray-200"
              >
                <span className="text-blue-500 text-xl">✅</span>
                <span>
                  <strong>{item.boldText}</strong> {item.normalText}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-gray-900 dark:text-gray-300">
            Whether you’re seeking a memorable brand domain, looking to divest,
            or want to understand the hidden value in your domain holdings — I
            can help.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
