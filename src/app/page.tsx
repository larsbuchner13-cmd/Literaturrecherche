export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Literaturrecherche
        </h1>
        <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
          Setup abgeschlossen. Projektverwaltung und PDF-Upload folgen in der
          nächsten Phase.
        </p>
        <form action="/api/logout" method="POST">
          <button
            type="submit"
            className="rounded-md border border-black/15 px-3 py-1.5 text-sm text-black hover:bg-black/5 dark:border-white/20 dark:text-zinc-50 dark:hover:bg-white/10"
          >
            Abmelden
          </button>
        </form>
      </div>
    </div>
  );
}
