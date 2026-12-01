import { redirect } from "next/navigation";

export const metadata = {
  title: "Home",
  description: "Discover your next favorite book with LibroDiscovery.",
};

export default async function Home() {
  redirect("/dashboard");
}
