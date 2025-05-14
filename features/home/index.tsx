"use client";

import { motion } from "motion/react";

import { Container } from "@/components/ui/container";
import { containerVariants } from "@/constant/motion";

export const Home = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <Container id="home-content" className="py-10 md:py-20">
        Home
      </Container>
    </motion.div>
  );
};
