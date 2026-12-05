import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Gamepad2, Music, Dumbbell, Plane, BookOpen } from "lucide-react";

const hobbies = [
  {
    title: "Gaming",
    icon: Gamepad2,
    description: "I love playing online games like Mobile Legends and Call of Duty.",
  },
  {
    title: "Hanging out with friends",
    icon: Music,
    description: "I enjoy being active and having fun with friends.",
  },
  {
    title: "Fitness",
    icon: Dumbbell,
    description: "I workout to stay healthy and fit.",
  },
  
  {
    title: "Sports",
    icon: BookOpen,
    description: "I love playing basketball during my free time to stay active and also as a way to socialize with my friends.",
  },
];

export default function Hobbies() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 pb-12">
      <header className="max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl">
          Life beyond the <span className="text-yellow-300">screen.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          The activities, sounds, and places that help me recharge and find fresh inspiration.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hobbies.map((hobby, index) => {
          const Icon = hobby.icon;
          return (
            <Card key={hobby.title} className="group min-h-56 border-white/10 bg-[#111113] py-0 transition duration-200 hover:-translate-y-1 hover:border-yellow-300/40 hover:bg-[#151515]">
              <CardHeader className="p-6 pb-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-[0.2em] text-zinc-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="rounded-xl border border-yellow-300/15 bg-yellow-300/[0.08] p-3 text-yellow-300 transition group-hover:bg-yellow-300 group-hover:text-zinc-950">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                </div>
                <CardTitle className="mt-5 font-heading text-lg font-semibold text-white">{hobby.title}</CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <p className="text-sm leading-6 text-zinc-400">{hobby.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
