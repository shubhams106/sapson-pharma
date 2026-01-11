import Image from "next/image";
import Link from "next/link";
import React from "react";

import MobileNavigation from "./MobileNavigation";
import Theme from "./Theme";

import { auth, signOut } from "@/auth";
import UserAvatar from "@/components/UserAvatar";
import NavLinks from "./NavLinks";
import { SheetClose } from "@/components/ui/sheet";
import ROUTES from "@/constants/routes";
import { LogOut } from "lucide-react";
import { Button } from "react-day-picker";


const Navbar = async () => {
  const session = await auth();
  const userId = session?.user?.id;

  return (
    <nav className="flex-between background-light900_dark200 shadow-light-300 fixed z-50 w-full gap-5 py-1 px-6 sm:px-12 dark:shadow-none">
      <Link href="/" className="flex items-center gap-1">
        <Image
          src="/images/Sapson-logo.png"
          width={150}
          height={150}
          alt="Sapson Logo"
          priority
        />

        {/* <p className="h2-bold font-space-grotesk text-dark-100 dark:text-light-900 max-sm:hidden">
          Dev<span className="text-primary-500">Pharma</span>
        </p> */}
      </Link>
      <section className="h-full gap-6 md:flex hidden">
        <NavLinks showQueriesPage={false} />
      </section>
      <div className="flex-between gap-5">
        <Theme />
        {session?.user?.id && (
          <UserAvatar
            // id={session.user.id}
            name={session.user.name!}
            imageUrl={session.user?.image}
          />
        )}
        <div className="flex">
          <div className="block md:hidden">
            <MobileNavigation />
          </div>
          <div className="hidden md:flex gap-3">
            {userId ? (
              <form
                action={async () => {
                  "use server";

                  await signOut();
                }}
              >
                <Button
                  type="submit"
                  className="base-medium w-fit !bg-transparent px-4 py-3"
                >
                  <LogOut className="size-5 text-black dark:text-white" />
                  <span className="text-dark300_light900">Logout</span>
                </Button>
              </form>
            ) : (
              <>
                <Link href={ROUTES.SIGN_IN}>
                  <Button className="small-medium btn-secondary min-h-[41px] w-full rounded-lg px-4 py-3 pointer shadow-none">
                    <span className="primary-text-gradient">Log In</span>
                  </Button>
                </Link>
                <Link href={ROUTES.SIGN_UP}>
                  <Button className="small-medium light-border-2 btn-tertiary text-dark400_light900 pointer min-h-[41px] w-full rounded-lg border px-4 py-3 shadow-none">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
