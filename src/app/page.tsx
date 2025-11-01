import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black">
      <div className="rounded-2xl p-10 text-center">
        <h1 className="text-4xl font-bold text-white">ReleaseHub ✅</h1>
        <p className="mt-2 text-white/70">Next.js + TS + Tailwind läuft.</p>

        <Button className="mt-6">Get Started</Button>
      </div>
    </main>
  );
}
