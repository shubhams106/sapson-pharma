"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { Button } from "./ui/button";

const GetQuoteBtn = ({ label = '' }: { label?: string }) => {
  const router = useRouter();
  return (
    <Button
      size="lg"
      className="primary-gradient"
      onClick={() => router.push("/ask-query")}
    >
      {label ? label : 'Get Quote'}
    </Button>
  );
};

export default GetQuoteBtn;
