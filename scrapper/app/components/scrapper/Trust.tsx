import Image from "next/image";
import React from "react";
import Marquee from "react-fast-marquee";
import CardWrapper from "../global/CardWrapper";

type Props = {};

const Trust = (props: Props) => {
  const data = [
    {
      label: "Shopify Partner",
      icon: "/shopify.webp",
    },
    {
      label: "Google Partner",
      icon: "/google.jpg",
    },
    {
      label: "Amazon Verified",
      icon: "/amazon.jpg",
    },
    {
      label: "GDPR Compliant",
      icon: "/gdpr.webp",
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center px-4 -mt-24">
      <CardWrapper className="px-0 max-w-4xl w-full place-self-center py-12 rounded-2xl">
        <div className="text-center">
          <p className="text-xl md:text-2xl font-bold mb-8 px-4 text-gray-900 dark:text-gray-200">
            Trusted by 200+ eCommerce brands and agencies
          </p>
          <Marquee loop={0} className="max-md:my-12 md:my-8">
            {data.map((item) => (
              <div className="flex items-center gap-2 mx-12">
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={35}
                  height={35}
                />
                <p className="">{item.label}</p>
              </div>
            ))}
          </Marquee>
          <p className="text-sm mt-4">
            Powered scrapers for 3 of the top 50 Shopify stores
          </p>
        </div>
      </CardWrapper>
    </div>
  );
};

export default Trust;
