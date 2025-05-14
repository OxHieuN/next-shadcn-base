/* eslint-disable @next/next/no-img-element */
"use client";

import { Container } from "@/components/ui/container";
import { IconButton } from "@/components/ui/icon-button";
import { Paths } from "@/constant/path";
import { MessageIcon } from "@/icons/message";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { LanguageDropdown } from "./components/LanguageDropdown";
import { UserDropdown } from "./components/UserDropdown";

const Header = () => {
  return (
    <header
      className={cn(
        "w-full",
        "bg-[linear-gradient(90deg,_#FF7A00_0%,_#FFB347_100%)] relative"
      )}
    >
      <Container className="flex max-w-7xl items-center justify-between py-2 relative z-10">
        <Link className="font-bold text-2xl" href={Paths.Home}>
          <>LOGO</>
        </Link>

        {/* Right Section */}
        <div className="flex items-center">
          <div className="flex items-center gap-2 border-r border-[#B6BAC366] pr-6 relative">
            <Link href={Paths.Home}>
              <div>
                <IconButton
                  className={cn("w-10 h-10 text-brand")}
                  icon={<MessageIcon />}
                />
              </div>
            </Link>
          </div>

          <LanguageDropdown />
          <UserDropdown />
        </div>
      </Container>
    </header>
  );
};

export default Header;
