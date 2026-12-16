import { notFound } from "next/navigation";
import RenderLabClient from "./RenderLabClient";

export const metadata = { robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ scene?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { scene = "corridor" } = await searchParams;
  return <RenderLabClient scene={scene} />;
}
