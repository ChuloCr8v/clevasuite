import React from "react";
import CardWrapper from "../global/CardWrapper";

const data = [
  {
    label: "Products Scrapped",
    count: "2.5M+",
  },
  {
    label: "Accuracy",
    count: "98.9%",
  },
  {
    label: "Happy Users",
    count: "200+",
  },
];

const Statistics = () => {
  return (
    <section className="flex flex-col items-center justify-center relative z-50 px-4 mt-12">
      <div className="max-w-4xl grid md:grid-cols-3 gap-2 md:gap-4 w-full">
        {data.map((item) => (
          <CardWrapper>
            <p className="font-semibold text-2xl text-primary">{item.count}</p>
            <p className="text-gray-600 dark:text-gray-300 text-center">
              {item.label}
            </p>
          </CardWrapper>
        ))}
      </div>
    </section>
  );
};

export default Statistics;
