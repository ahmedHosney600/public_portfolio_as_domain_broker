import React, { useContext, useEffect } from "react";
import { contactLinks } from "../constants";
import { ThemeContext } from "../themeProvider";
import { motion } from "framer-motion";

const Contact = () => {
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;
  // let isInitial = true;
  // useEffect(() => {
  //   isInitial = false;
  // }, []);
  return (
    <div
      id="contact"
      className={
        darkMode ? "bg-gray-100 pt-24" : "bg-gray-900 pt-24 pb-16 text-white"
      }
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold"
        >
          Let’s Talk
        </motion.h2>

        {/* Intro Copy */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`mt-8 text-xl leading-relaxed max-w-3xl mx-auto `}
        >
          <span>
            Have a domain you want to sell? Looking to acquire a strategic name?
            Or just want to understand the value of your domain portfolio?
            <br />
            <br />
            I’m always open to discussing new opportunities and helping brands
            and entrepreneurs own a better domain future.
          </span>
        </motion.p>

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid md:grid-cols-3 gap-8 text-center"
        >
          <div>
            <h3 className="text-2xl font-semibold text-blue-500">
              Schedule a Call
            </h3>
            <a
              href="https://calendly.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-3 text-lg font-medium hover:text-blue-400 transition"
            >
              Book a Meeting →
            </a>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-blue-500">Email</h3>
            <a
              href="mailto:contact@ahmedhosney.top"
              className="block mt-3 text-lg font-medium hover:text-blue-400 transition"
            >
              contact@ahmedhosney.top
            </a>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-blue-500">Connect</h3>
            <ul className="flex justify-center mt-3">
              {contactLinks.map((el, i) => (
                <motion.a
                  key={i}
                  href={el.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2 }}
                  className="mx-3"
                >
                  <img
                    src={el.url}
                    alt={el.name}
                    className={`${
                      el.name == "Twitter" ? "w-16 h-16" : "w-8 h-8"
                    }`}
                  />
                </motion.a>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Closing Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-lg "
        >
          Let’s build something valuable — one domain at a time.
        </motion.div>
      </div>

      {/* Footer */}
      <div
        className={
          darkMode
            ? "w-full bg-white text-black text-lg py-4 flex justify-center mt-16"
            : "w-full bg-gray-900 text-white text-lg py-4 flex justify-center mt-16"
        }
      >
        Made with
        <div className="text-red-500 px-2 text-2xl">&#10084;</div>
        by Ahmed Hosney
      </div>
    </div>
  );
};

export default Contact;
