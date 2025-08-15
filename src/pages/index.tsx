"use client";

import { useRouter } from "next/router";
import { useEffect } from "react";

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    const storedAuth = localStorage.getItem("auth");
    if (!storedAuth) {
      router.replace("/sign-in");
      return;
    }

    try {
      router.replace("/dashboard");
    } catch (error) {
      console.error("Auth parse error:", error);
      localStorage.removeItem("auth");
      router.replace("/sign-in");
    }
  }, [router]);

  return null;
};

export default Home;
