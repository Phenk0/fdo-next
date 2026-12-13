const schedule = [
  {
    title: "Понеділок – четвер",
    description: "з 8:00 до 17:15 год.",
  },
  {
    title: "П’ятниця",
    description: "з 8:00 до 16:00 год.",
  },
  {
    title: "Обідня перерва",
    description: "з 12:00 до 13:00 год.",
  },
  {
    title: "Видача довідок",
    description: "четвер з 14:00 год.",
  },
  {
    title: "Прийом громадян деканом з особистих питань",
    description: "щоп’ятниці з 10:00 до 12:00 год.",
  },
  {
    title: "Старостат",
    description: "щовівторка з 13:00 год. (аудиторія №40).",
  },
  {
    title: "Збори студентського самоврядування факультету",
    description: "кожен третій четвер місяця.",
  },
];

export function DeaneryWorkingSchedule() {
  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-semibold">Графік роботи деканату</h2>

      <div className="divide-y rounded-xl border bg-card px-5">
        {schedule.map(({ title, description }) => (
          <div
            key={title}
            className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-muted-foreground sm:text-right">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
