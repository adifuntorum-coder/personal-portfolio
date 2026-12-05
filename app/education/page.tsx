import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

const educationList = [
  {
    degree: "General Academic Strand",
    institution: "Quezon Camarines High School Inc",
    period: "2023 - 2025",
    description: "a flexible Senior High School (SHS) track in the Philippines designed for students who are still undecided about their college degree or career path.",
    achievements: ["With Honor", "Boy's Scout of the Year ",]
  },
  {
    degree: "BS in Computer Science",
    institution: "Naga College Foundaiton",
    period: "2025 - 2029",
    description: "Full stack web development, database management, cloud computing, as well as Cybersecurity.",
    achievements: ["Made a full Stack System"],
  },
];

export default function Education() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 pb-12">
      <header className="max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-6xl">
          Always learning<span className="text-yellow-300">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
          A look at the schools, studies, and milestones along my learning journey.
        </p>
      </header>

      <ol className="relative space-y-5 before:absolute before:bottom-10 before:left-[1.05rem] before:top-10 before:w-px before:bg-gradient-to-b before:from-yellow-300/70 before:via-white/15 before:to-transparent sm:space-y-6">
        {educationList.map((item) => (
          <li key={`${item.degree}-${item.period}`} className="relative pl-12 sm:pl-14">
            <span className="absolute left-2 top-8 z-10 flex size-3 items-center justify-center rounded-full bg-yellow-300 ring-[6px] ring-[#09090b]" aria-hidden="true" />
            <Card className="border-white/10 bg-[#111113] py-0">
              <CardHeader className="p-6 pb-4 sm:p-7 sm:pb-5">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-yellow-300/10 text-yellow-300">
                      <GraduationCap className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <CardTitle className="font-heading text-lg font-semibold leading-snug text-white sm:text-xl">{item.degree}</CardTitle>
                      <CardDescription className="mt-1 text-zinc-400">{item.institution}</CardDescription>
                    </div>
                  </div>
                  <span className="w-fit rounded-full border border-yellow-300/20 bg-yellow-300/[0.06] px-3 py-1.5 text-xs font-semibold tracking-wide text-yellow-200">
                    {item.period}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-5 px-6 pb-6 sm:px-7 sm:pb-7">
                <p className="leading-7 text-zinc-400">{item.description}</p>
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
                    <Award className="size-4 text-yellow-300" aria-hidden="true" /> Key highlights
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {item.achievements.map((achievement) => (
                      <li key={achievement} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs leading-5 text-zinc-300">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
}
