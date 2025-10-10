"use client";

import { Button } from "antd";
import { ArrowRight, CheckCircleIcon } from "lucide-react";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
import ContactModal from "./ContactModal";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CardWrapper from "../global/CardWrapper";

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
    price: 79,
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
    price: 199,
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
        <CardWrapper className="flex items-start justify-between max-w-[600px] w-full border rounded-xl p-6 relative">
          <div>
            <p className="text-2xl font-semibold text-left">
              {pricingData[0].title}
            </p>
            <p className="text-gray-600 dark:text-gray-400">
              {pricingData[0].subtitle}
            </p>
            <div className="space-y-1 -ml-1 mt-4">
              {pricingData[0].features.map((f, index) => (
                <div className="flex items-center gap-2" key={index}>
                  <CheckCircleIcon className="h-4 text-primary" />{" "}
                  <span className="text-gray-600 dark:text-gray-400">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <span className="text-4xl text-black dark:text-white font-semibold">
              ${pricingData[0].price}
            </span>
            /month
          </div>

          <Button
            type="primary"
            className="rounded-full absolute bottom-4 right-4 h-12 w-12"
          >
            <Link href={"/scrapper/demo"}>
              <ArrowRight className="animate-pulse !text-2xl" />
            </Link>
          </Button>
        </CardWrapper>

        {/* Paid Plans */}
        <div className="grid md:grid-cols-3 gap-4 max-w-7xl w-full mt-8 mx-auto">
          {pricingData.slice(1).map((item, index) => (
            <CardWrapper
              className={twMerge(
                "space-y-6 relative flex flex-col",
                index === 1 && "border-primary pt-0 mt-4 md:mt-0"
              )}
              key={index}
            >
              {index === 1 && (
                <div className="place-self-center bg-primary text-white rounded-full px-3 py-1 absolute -top-4 w-fit">
                  Most Popular
                </div>
              )}
              <div>
                <h2 className="font-semibold text-2xl">{item.title}</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.subtitle}
                </p>
              </div>

              <div>
                <span className="text-3xl text-black dark:text-white font-semibold">
                  ${item.price}
                </span>
                /month
              </div>

              <div className="space-y-1">
                {item.features.map((f, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <CheckCircleIcon className="h-4 text-primary" />{" "}
                    <span className="text-gray-600 dark:text-gray-400">
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                onClick={() => handleClick(item.title, item)}
                type="primary"
                className="w-full h-9 font-semibold"
              >
                {item.title === "Starter"
                  ? "Start Free Trial"
                  : item.title === "Pro"
                  ? "Upgrade to Pro"
                  : "Contact Sales"}
              </Button>
            </CardWrapper>
          ))}
        </div>

        <Button size="large" type="primary" className="place-self-center mt-12">
          Custom Data Request
        </Button>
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
