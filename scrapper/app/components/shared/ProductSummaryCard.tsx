import { IconType } from "antd/es/notification/interface";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

type Props = {
  data: {
    gradient: string;
    icon: IconType | string;
    title: string;
    description: string;
    link: string;
  }[];
};

const ProductSummaryCard = ({ data }: Props) => {
  return (
    <div className="grid md:grid-cols-3">
      {data.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={
            "rounded-2xl p-1 -ml-1 -mt-1 bg-gradient-to-tr from-pink-200 via-transparent to-primary/20 duration-200  hover:to-pink-400 transition-all overflow-hidden"
          }
        >
          <div
            className={`bg-background p-4 rounded-xl h-full flex flex-col justify-between space-y-3`}
          >
            <div className="space-y-6">
              <div className="text-5xl relative">
                <div className="relative z-10 top-2 left-2">{p.icon}</div>
                <div
                  className={`absolute z-0 top-0 left-0 bg-gradient-to-br ${p.gradient} w-12 h-12 rounded-full p-3`}
                ></div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold mb-2 relative z-20">
                  {p.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {p.description}
                </p>
              </div>
            </div>

            <Link
              href={p.link}
              className="text-primary dark:text-white font-semibold mt-auto underline underline-offset-4 hover:text-pink-500 transition"
            >
              Try it →
            </Link>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ProductSummaryCard;
