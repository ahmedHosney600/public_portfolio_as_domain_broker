import React, { useContext } from "react";
import { serviceData } from "../constants";
import { ThemeContext } from "../themeProvider";
import { motion } from "framer-motion";

const Services = () => {
  const theme = useContext(ThemeContext);

  return (
    <div
      className={theme.state.darkMode ? "pb-20 bg-gray-100" : "pb-20 bg-black"}
    >
      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20"
        id="services"
      >
        <h2
          className={
            theme.state.darkMode
              ? "text-5xl font-bold text-center"
              : "text-5xl font-bold text-center text-white"
          }
        >
          Services
        </h2>

        <h4 className="mt-12 text-3xl font-semibold text-blue-500 text-center">
          What I Provide
        </h4>

        <div className="mt-12 relative">
          {/* Vertical line for a timeline-style layout */}
          <div className="absolute left-5 top-0 bottom-0 w-1 bg-blue-500 rounded-full hidden md:block"></div>

          <div className="flex flex-col space-y-10">
            {serviceData.map((el, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative p-6 flex items-center justify-start gap-8 rounded-2xl  shadow-lg ${
                  theme.state.darkMode ? "bg-white" : "bg-gray-100"
                } hover:shadow-2xl transition-all`}
              >
                <div className="hidden md:block  w-5 h-5 bg-blue-500 rounded-full border-4 border-white"></div>

                <div className="flex flex-col gap-4 md:flex-row md:items-center md:space-x-6">
                  <img
                    src={el.img}
                    alt={el.name}
                    className="w-20 h-20 object-contain mx-auto md:mx-0"
                  />
                  <div className="mt-4 md:mt-0 text-center md:text-left">
                    <h4 className="text-2xl font-bold text-blue-600">
                      {el.name}
                    </h4>
                    <p className="text-lg mt-2 text-gray-700">{el.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
