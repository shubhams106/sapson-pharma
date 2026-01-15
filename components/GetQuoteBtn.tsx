"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "./ui/button";

const GetQuoteBtn = ({ label = 'Get Quote' }: { label?: string }) => {
  const router = useRouter();
  return (
    <Button
      size="lg"
      className="primary-gradient"
      onClick={() => router.push("/ask-query")}
    >
      {label}
    </Button>
  );
};

export default GetQuoteBtn;
