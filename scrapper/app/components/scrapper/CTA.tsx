import { Play } from "lucide-react";
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";

const CTA = () => {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto px-4 text-center max-w-4xl rounded-3xl bg-gradient-to-b from-primary/20 to-green-600/20 dark:to-transparent py-20">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
          Stop Guessing – Start Outpricing
        </h2>
        <p className="mb-8 opacity-90">
          Join 1,200+ eCommerce brands using our data to win the pricing war
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <PrimaryButton
            icon={<FaArrowRight />}
            link={"/#pricing"}
            text={"Get Started"}
          />
          <SecondaryButton
            link={"/scrapper/#demo"}
            icon={<Play />}
            text={"Claim Your Free Competitor Demo"}
            className="md:max-w-fit md:px-12"
          />
        </div>
      </div>
    </section>
  );
};

export default CTA;
