"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

import { SheetClose } from "@/components/ui/sheet";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";

const NavLinks = ({
  showQueriesPage = false,
  isMobileNav = false,
  userId,
}: {
  showQueriesPage: boolean;
  isMobileNav?: boolean;
  userId?: string;
}) => {
  const pathname = usePathname();
  return (
    <>
      {sidebarLinks.map((item) => {
        const isActive =
          (pathname.includes(item.route) && item.route.length > 1) ||
          pathname === item.route;

        if (item.route === "/profile") {
          if (userId) item.route = `${item.route}/${userId}`;
          else return null;
        }

        if (item.route === "/queries") {
          if (showQueriesPage) item.route = "/queries";
          else return null;
        }

        const LinkComponent = (
          <Link
            href={item.route}
            key={item.label}
            className={cn(
              isActive
                ? "primary-gradient rounded-lg text-light-900"
                : "text-dark300_light900",
              "flex items-center justify-start gap-2 bg-transparent p-3"
            )}
          >
            <Image
              src={item.imgURL}
              alt={item.label}
              width={16}
              height={16}
              className={cn({ "invert-colors": !isActive })}
            />
            <p
              className={cn(
                isActive ? "font-bold" : "font-medium",
                !isMobileNav && "max-lg:hidden",
                'text-sm md:text-md'
              )}
            >
              {item.label}
            </p>
          </Link>
        );

        return isMobileNav ? (
          <SheetClose asChild key={item.route}>
            {LinkComponent}
          </SheetClose>
        ) : (
          <React.Fragment key={item.route}>{LinkComponent}</React.Fragment>
        );
      })}
    </>
  );
};

export default NavLinks;
