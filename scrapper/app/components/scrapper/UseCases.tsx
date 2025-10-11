import { CardTitle } from "@/app/components/ui/card";
import { Button } from "antd";
import { Target, Zap, Shield, Users, ArrowRight } from "lucide-react";
import React from "react";
import { twMerge } from "tailwind-merge";
import CardWrapper from "../global/CardWrapper";

type Props = {};

const data = [
  {
    title: "Amazon Sellers",
    description:
      "Monitor Buy Box winners, pricing history, and review sentiment.",
    icon: <Target className=" text-orange-500" size={32} />,
  },
  {
    title: "Shopify Stores",
    description:
      "Track competitor discount strategies and new product launches.",
    icon: <Zap className=" text-green-500" size={32} />,
  },
  {
    title: "DTC Brands",
    description: "Discover unauthorized sellers undercutting your MAP pricing.",
    icon: <Shield className=" text-red-500" size={32} />,
  },
  {
    title: "Retail Agencies",
    description: "White-label data feeds for your clients' dashboards.",
    icon: <Users className=" text-purple-500" size={32} />,
  },
];
const UseCases = (props: Props) => {
  return (
    <section
      id="use-cases"
      className="py-20 bg-gradient-to-b from-primary/20 to-transparent relative z-20"
    >
      <div className="max-w-4xl flex flex-col justify-center items-center gap-10 mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4 text-center text-gray-900 dark:text-gray-200">
          How eCommerce Brands <br></br> Use Our Data
        </h2>

        <div className="grid md:grid-cols-2  gap-4 max-md:h-[300px] max-md:overflow-auto hide-scrollbar ">
          {data.map((feature, index) => (
            <CardWrapper
              key={index}
              className={twMerge(
                `text-center rounded-xl border-2  max-md:sticky top-0`,
                index === 1 && "top-3",
                index === 2 && "top-6",
                index === 3 && "top-0",
                index === data.length + 1 && "!-top-20"
              )}
            >
              <div className="relative px-4 space-y-2 h-full w-full">
                <div className="flex flex-col justify-center items-center gap-3">
                  {feature.icon}
                  <CardTitle className="text-xl  text-gray-900 dark:text-gray-200">
                    {feature.title}
                  </CardTitle>
                </div>
                <p className="">{feature.description}</p>
              </div>
            </CardWrapper>
          ))}
        </div>

        {/* <Button
          className="p-6 rounded-xl bg-gradient-to-r to-blue-800 from-primary text-xl duration-200 mt-6"
          type="primary"
        >
          Get a Free Demo for Your Niche
          <ArrowRight className="ml-2 mt-1.5" />
        </Button> */}
      </div>
    </section>
  );
};

export default UseCases;
