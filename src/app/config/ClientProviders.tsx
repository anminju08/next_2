"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { ReactNode } from "react";
export const queryClient = new QueryClient();

 
interface Props {
  children: ReactNode;
}

// { children }: Props 구문을 통해 children prop의 타입을 명시적으로 지정 
export default function ReactQueryProvider({ children }: Props) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}