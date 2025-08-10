"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "./ui/button";

const GetQuoteBtn = () => {
  const router = useRouter();
  return (
    <Button
      size="lg"
      className="primary-gradient"
      onClick={() => router.push("/ask-query")}
    >
      Get Quote
    </Button>
  );
};

export default GetQuoteBtn;
