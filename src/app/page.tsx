export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center bg-slate-950 px-6 py-16">
      <div className="max-w-2xl rounded-[2rem] border border-white/10 bg-white/8 p-10 text-white shadow-2xl backdrop-blur">
        <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">
          Ejercicio 1
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">
          Componentes reutilizables con CSS Modules y Tailwind CSS
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-slate-200">
          El laboratorio quedó separado en su propia carpeta y la implementación principal
          está disponible en la ruta <code>/styling</code>.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            className="inline-flex h-12 items-center justify-center rounded-full bg-cyan-300 px-6 font-medium text-slate-950 transition hover:bg-cyan-200"
            href="/styling"
          >
            Abrir laboratorio
          </a>
          <a
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 px-6 font-medium text-white transition hover:bg-white/10"
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noreferrer"
          >
            Referencia Tailwind
          </a>
        </div>
      </div>
    </main>
  );
}
