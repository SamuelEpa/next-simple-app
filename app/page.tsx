"use client"
import { useRouter } from "next/navigation";
import { useEffect } from "react";


const RootPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace('/login');
  }, []);

  return null;
}

export default RootPage