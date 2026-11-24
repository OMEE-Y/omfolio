const TECH_CATEGORIES = [
  {
    category: "Languages",
    items: ["TypeScript", "Java", "Javascript"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Spring Boot", "Express"],
  },
  {
    category: "Databases & ORM",
    items: ["MySQL", "MongoDB", "Prisma"],
  },
  {
    category: "DevOps & Tooling",
    items: ["Docker", "Git"],
  },
] as const;

export const TechIcon = () => {
  return (
    <section className="mt-8 md:mt-14 w-full mx-auto px-4 md:px-0">
      <h2 className="font-instrument text-3xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100">
        skills
      </h2>

      <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80 border-y border-zinc-100 dark:border-zinc-800/80">
        {TECH_CATEGORIES.map(({ category, items }) => (
          <div
            key={category}
            className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 py-4"
          >
            <span className="w-40 shrink-0 text-sm font-medium text-zinc-400 dark:text-zinc-500">
              {category}
            </span>

            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {items.map((name) => (
                <li
                  key={name}
                  className="inline-flex items-center text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};