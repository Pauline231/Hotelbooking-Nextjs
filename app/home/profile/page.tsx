"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ProfileDetail from "./_components/profile";
import { User } from "@/app/types/hotel";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";

type ApiError = {
  error: string;
};

export default function Page() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUser() {
      try {
        const res = await fetch("/api/profile", {
          credentials: "include", // 🔴 important
        });

        if (res.status === 401) {
          router.push("/login");
          return;
        }

        const data: User | ApiError = await res.json();

        if ("error" in data) {
          router.push("/login");
          return;
        }

        setUser(data);
      } catch (error) {
        console.error("Failed to fetch user", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    }

    getUser();
  }, [router]);

  if (loading) {
    return <div>Loading profile...</div>;
  }

  if (!user) {
    return null; // redirect already triggered
  }

  return (
    <div className="flex flex-col justify-between w-full">
      <Navbar/>
      <ProfileDetail user={user} />
      <Footer/>
       
    </div>
  );
}
