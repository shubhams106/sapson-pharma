import { ReactNode } from "react";

import LeftSidebar from "@/components/navigation/LeftSidebar";
import Navbar from "@/components/navigation/navbar";

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="background-light800_dark100 relative">
      <Navbar />
      <div className="flex">
        <LeftSidebar />
        <section className="flex min-h-screen flex-1 flex-col pb-6 pt-20 max-md:pb-14">
          {children}
        </section>
        {/* <RightSidebar /> */}
      </div>
    </main>
  );
};

export default RootLayout;
