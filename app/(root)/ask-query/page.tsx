import React from "react";

import { auth } from "@/auth"
import QueryForm from "@/components/forms/QueryForm";
import Image from "next/image";

const AskAQuestion = async () => {
  const session = await auth()

  return (
    <>
      <div className="relative h-[calc(100vh-80px)] w-full">
        <Image
          src="/images/ic_ask_query.jpg"
          alt="ask_query"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Optional Text on Banner */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-3xl font-bold text-white">
            Ask a Query
          </h1>
        </div>
      </div>
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-14">
        <h1 className="h1-bold text-dark100_light900 mt-8">Ask a query</h1>
        <div className="mt-9">
          <QueryForm session={session} />
        </div>
      </div>
    </>
  );
};

export default AskAQuestion;
