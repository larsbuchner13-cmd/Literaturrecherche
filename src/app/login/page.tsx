type LoginPageProps = {
  searchParams: Promise<{ from?: string; error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { from = "/", error } = await searchParams;

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 dark:bg-black">
      <form
        action="/api/login"
        method="POST"
        className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-black/10 bg-white p-8 dark:border-white/10 dark:bg-zinc-950"
      >
        <h1 className="text-xl font-semibold text-black dark:text-zinc-50">
          Literaturrecherche
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Bitte Passwort eingeben, um fortzufahren.
        </p>
        <input type="hidden" name="from" value={from} />
        <input
          type="password"
          name="password"
          autoFocus
          required
          placeholder="Passwort"
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm text-black outline-none focus:border-black/40 dark:border-white/20 dark:text-zinc-50 dark:focus:border-white/40"
        />
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">
            Falsches Passwort.
          </p>
        )}
        <button
          type="submit"
          className="rounded-md bg-black px-3 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          Anmelden
        </button>
      </form>
    </div>
  );
}
