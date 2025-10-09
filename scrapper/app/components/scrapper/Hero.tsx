"use client";

import { Play } from "lucide-react";
import React from "react";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import SecondaryButton from "./SecondaryButton";
import PrimaryButton from "./PrimaryButton";

const Hero = () => {
  return (
    <section className="py-48 lg:py-28 lg:pb-60 flex flex-col items-center justify-center min-h-screen w-screen relative overflow-hidden dark:bg-black">
      <div id="hero" className="px-4 max-w-7xl w-full relative z-20 md:pt-20">
        <div className="flex flex-col justify-center items-center gap-12 w-full">
          <div className="space-y-8 w-full flex flex-col justify-center items-center">
            <div className="space-y-4 flex flex-col justify-center items-center text-center">
              <h1 className="text-3xl lg:text-5xl font-black md:font-semibold leading-tight">
                Win the Pricing War <br />
                <span className="relative inline-block font-extrabold bg-gradient-to-r from-indigo-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent shimmer-text">
                  Automate
                  <span className="absolute inset-0 shimmer-glow" />
                </span>{" "}
                Your Competitor
                <br className="hidden md:block" /> & Market Research with{" "}
                <span className="relative inline-block font-extrabold bg-gradient-to-r from-indigo-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent shimmer-text">
                  AI
                </span>
              </h1>

              <p className="text-gray-600 dark:text-gray-300 max-w-3xl text-lg">
                Extract real-time product prices, reviews, and inventory levels
                from Amazon, Walmart, or any eCommerce site — powered by{" "}
                <span className="bg-gradient-to-r from-pink-500 to-indigo-400 bg-clip-text text-transparent font-semibold shimmer-text">
                  AI-driven automation
                </span>{" "}
                — so you can reprice faster, predict trends, and stock smarter.
              </p>
            </div>

            <div className="flex flex-col justify-center sm:flex-row gap-4 w-full">
              <div className="relative group">
                <PrimaryButton
                  className="w-full"
                  icon={<FaArrowRight />}
                  link={"/scrapper/#demo"}
                  text={
                    <span className="relative shimmer-button">Free Demo</span>
                  }
                />
              </div>

              <SecondaryButton
                link={"/#pricing"}
                icon={<Play size={18} />}
                text={"Get Started"}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full flex flex-col justify-center items-center">
        {/* <div className="bg-gradient-to-b from-white/90 dark:from-background to-transparent h-40 w-full absolute -top-10 z-10"></div> */}
        <Image
          src="/hero-vid.gif"
          height={1000}
          width={1000}
          alt="scrapper"
          className="w-full h-auto absolute top-[80%] z-0 object-cover opacity-90 dark:invert dark:hue-rotate-180"
        />
      </div>

      {/* Shimmer and glow animation styles */}
      <style jsx>{`
        @keyframes shimmerMove {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }

        .shimmer-text {
          background-size: 200% 200%;
          animation: gradient-x 6s ease infinite;
        }

        .shimmer-glow::before {
          content: "";
          position: absolute;
          top: 0;
          left: -50%;
          width: 200%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.8) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          animation: shimmerMove 3s ease-in-out infinite;
          filter: blur(4px);
          pointer-events: none;
        }

        .shimmer-button {
          position: relative;
          display: inline-block;
          font-weight: 600;
          background: linear-gradient(
            90deg,
            #ffffff,
            #f9a8d4,
            #a78bfa,
            #ffffff
          );
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradient-x 5s ease infinite;
        }

        @keyframes gradient-x {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @media (prefers-color-scheme: dark) {
          .shimmer-glow::before {
            background: linear-gradient(
              120deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(255, 255, 255, 0.25) 50%,
              rgba(255, 255, 255, 0) 100%
            );
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
