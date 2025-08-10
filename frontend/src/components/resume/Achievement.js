import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Achievement = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex gap-20"
    >
      <div>
        <div className="py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">2020-2023</p>
          <h2 className="text-4xl font-bold">Réalisations</h2>
        </div>
        <div className="mt-14 w-full h-[1000px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="site web de vente en ligne."
            subTitle="E_Shop."
            result="Success"
            des="Descriptions"
          />
          <ResumeCard
            title="Application pour une agence immobilière."
            subTitle="App-Immo."
            result="Success"
            des="Descriptions"
          />
          <ResumeCard
            title="Application de gestion de stock"
            subTitle="Product_Stock."
            result="Success"
            des="Descriptions"
          />
        </div>
      </div>
    
    </motion.div>
  );
};

export default Achievement;
