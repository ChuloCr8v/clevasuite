import { Play } from "lucide-react";
import React, { ReactNode } from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import PrimaryButton from "../scrapper/PrimaryButton";
import SecondaryButton from "../scrapper/SecondaryButton";
import { motion } from "framer-motion";

interface Props {
  title: ReactNode;
  subtitle: ReactNode;
  secondaryText?: string;
  secondaryLink?: string;
  primaryLink: string;
  primaryText: string;
  heroImg: string;
}

const Hero = ({
  title,
  subtitle,
  secondaryLink,
  secondaryText,
  primaryText,
  primaryLink,
  heroImg,
}: Props) => {
  return (
    <section className="py-48 lg:py-28 flex flex-col items-center w-screen relative hscreen">
      <div id="hero" className="px-4 max-w-7xl w-full relative z-20 md:pt-20">
        <div className="flex flex-col justify-center items-center gap-12 w-full">
          <div className="space-y-12 w-full flex flex-col justify-center items-center">
            <div className="space-y-8 flex flex-col justify-center items-center text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text relative z-10"
              >
                {title}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 relative z-10"
              >
                {subtitle}
              </motion.p>
            </div>

            <div className="flex flex-col justify-center sm:flex-row gap-4 w-full">
              {primaryLink && primaryText && (
                <PrimaryButton
                  icon={<FaArrowRight />}
                  link={primaryLink}
                  text={primaryText}
                />
              )}
              {secondaryText && secondaryLink ? (
                <SecondaryButton
                  icon={<Play size={18} />}
                  link={secondaryLink}
                  text={secondaryText}
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {heroImg && (
        <div className="relative w-full flex flex-col justify-center items-center ">
          <div className="bg-gradient-to-b from-white to-transparent h-40 w-full absolute -top-10 z-10"></div>
          <Image
            src={heroImg ?? "/hero-vid.gif"}
            height={1000}
            width={1000}
            alt="scrapper"
            className="w-full h-auto absolute top-[80%] z-0"
          />
        </div>
      )}
    </section>
  );
};

export default Hero;
