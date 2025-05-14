/* eslint-disable @next/next/no-img-element */
"use client";

import { Container } from "@/components/ui/container";
import Link from "next/link";

const MENU = [
  {
    label: "Home",
    src: "/",
  },
  {
    label: "Premium",
    src: "/premium",
  },
  {
    label: "Connect",
    src: "/connect",
  },
  {
    label: "My Profile",
    src: "/profile",
  },
  {
    label: "Blog",
    src: "/blog",
  },
];

export const Footer = () => {
  return (
    <footer className="bg-[url(/images/footer-bg.webp)] bg-contain bg-bottom bg-no-repeat bg-[#090504]">
      <Container className="py-10 md:py-16">
        <div className="flex flex-col md:flex-row max-md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-white">
            {MENU.map((item, index) => (
              <Link
                key={index}
                href={item.src}
                className="hover:text-brand transition px-3 md:last:pr-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex max-md:flex-col justify-between gap-6 items-center mt-10 md:mt-20 lg:mt-[118px]">
          <p className="text-sm text-gray-400">
            © 2026 Connect. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};
