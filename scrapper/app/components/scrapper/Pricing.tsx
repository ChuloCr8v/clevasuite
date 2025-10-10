"use client";

import { Button } from "antd";
import { ArrowRight, CheckCircleIcon } from "lucide-react";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
import ContactModal from "./ContactModal";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CardWrapper from "../global/CardWrapper";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";

type Props = {};

export type PricingItem = {
  title: string;
  subtitle: string;
  price: number;
  features: string[];
};

export const pricingItemData = {
  title: "",
  subtitle: "",
  price: 0,
  features: [""],
};

export const pricingData: PricingItem[] = [
  {
    title: "Demo",
    subtitle: "Try it free — see real Amazon data instantly",
    price: 0,
    features: [
      "Scrape up to 100 products (one-time)",
      "1 ASIN or Keyword Search",
      "Partial CSV/JSON export",
      "View key data: title, price, rating",
    ],
  },
  {
    title: "Starter",
    subtitle: "For small sellers validating product ideas",
    price: 29,
    features: [
      "Up to 5,000 products/month",
      "Multi-ASIN & keyword search",
      "Full CSV/JSON exports",
      "Basic AI data cleaning",
      "Shared proxies & standard speed",
    ],
  },
  {
    title: "Pro",
    subtitle: "For growing stores & research teams",
    price: 59,
    features: [
      "Up to 25,000 products/month",
      "Competitor & category scraping",
      "Scheduled scraping (daily/weekly)",
      "Smart AI parsing & summary reports",
      "Proxy rotation & faster speed",
      "API access for integrations",
    ],
  },
  {
    title: "Business",
    subtitle: "For agencies, analysts & enterprise use",
    price: 99,
    features: [
      "Up to 100,000+ products/month",
      "Unlimited competitors & keywords",
      "Dedicated proxies for stability",
      "White-label CSV/JSON reports",
      "Priority API bandwidth",
      "Team collaboration access",
    ],
  },
];

const Pricing = (props: Props) => {
  const [visible, setVisible] = useState(false);
  const [pricingItems, setPricingItems] = useState(pricingItemData);
  const router = useRouter();

  const handleClick = (title: string, data?: PricingItem) => {
    if (title === "Demo") {
      router.push("/scrapper/#demo");
      return;
    } else {
      setVisible(true);
      setPricingItems(data ?? pricingItemData);
    }
    setVisible(true);
  };

  return (
    <section
      id="pricing"
      className="pt-8 w-screen bg-gradient-to-b from-primary/20 to-transparent"
    >
      <div className="flex flex-col justify-center items-center mx-auto px-4 mt-8">
        <div className="text-center mb-8 max-w-2xl">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Get Amazon Data at Any Scale
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Scrape, analyze, and export Amazon data in seconds — powered by AI
            precision.
          </p>
        </div>

        {/* Demo Plan */}
        <CardWrapper className="flex items-start justify-between max-w-[600px] w-full border p-6 relative !rounded-2xl">
          <div className="space-y-2 w-full">
            <div className="w-full">
              <div className="flex items-center justify-between gap-3 !w-full">
                <p className="text-2xl font-semibold text-left text-gray-900 dark:text-gray-200">
                  {pricingData[0].title}
                </p>
                <p className="">
                  <span className="text-4xl text-black dark:text-white font-semibold">
                    ${pricingData[0].price}
                  </span>
                  /month
                </p>
              </div>

              <p className="text-gray-600 text-left  dark:text-gray-400 text-sm">
                {pricingData[0].subtitle}
              </p>
              <div className="space-y-3 -ml-1 !mt-4">
                {pricingData[0].features.map((f, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <CheckCircleIcon className="h-4 text-primary" />{" "}
                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                      {f}
                    </span>
                  </div>
                ))}

                <Button
                  type="primary"
                  className="rounded-full bg-gradient-to-l from-pink-500 to-primary absolute bottom-4 right-4 h-12 w-12"
                >
                  <Link href={"/scrapper/demo"}>
                    <ArrowRight className="animate-pulse !text-2xl" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </CardWrapper>

        {/* Paid Plans */}
        <div className="grid lg:grid-cols-3 gap-4 max-w-7xl w-full mt-8 lg:mt-16 mx-auto">
          {pricingData.slice(1).map((item, index) => (
            <CardWrapper
              className={twMerge(
                "max-lg:max-w-[600px] max-lg:place-self-center justify-between flex flex-col !rounded-2xl",
                index === 1 && "border-pink-500 pt-0 mt-4 lg:mt-0"
              )}
              key={index}
            >
              <div className="space-y-6 relative flex flex-col">
                {index === 1 && (
                  <div className="place-self-center bg-background border border-pink-600  text-pink-600 rounded-full px-6 py-2 absolute -top-6 w-fit">
                    Most Popular
                  </div>
                )}
                <div>
                  <h2
                    className={twMerge(
                      "font-semibold text-2xl text-gray-950 dark:text-gray-200 pt-4"
                    )}
                  >
                    {item.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {item.subtitle}
                  </p>
                </div>

                <div className="dark:text-gray-400 text-gray-600">
                  <span className="text-3xl text-pink-500 font-semibold">
                    ${item.price}
                  </span>
                  /month
                </div>

                <div className="space-y-3">
                  {item.features.map((f, index) => (
                    <div className="flex items-center gap-2" key={index}>
                      <CheckCircleIcon className="h-4 text-pink-500" />{" "}
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <SecondaryButton
                className="!w-full md:max-w-full mt-6 shadow-none *:!text-sm"
                onClick={() => handleClick(item.title, item)}
                text={
                  item.title === "Starter"
                    ? "Start Free Trial"
                    : item.title === "Pro"
                    ? "Upgrade to Pro"
                    : "Contact Sales"
                }
                link={""}
                icon={undefined}
              />
            </CardWrapper>
          ))}
        </div>

        <PrimaryButton
          type="BUTTON"
          className="place-self-center mt-12"
          text="Custom Data Request"
        />
      </div>

      <ContactModal
        visible={visible}
        setVisible={setVisible}
        data={pricingItems}
        setPricingItems={setPricingItems}
      />
    </section>
  );
};

export default Pricing;
