export function SimulationHero() {
  return (
    <div className="mb-8 text-center flex flex-col items-center">
      <div className="flex flex-col items-center sm:flex-row gap-2 justify-center">
        <h1 className="text-foreground text-3xl font-semibold sm:text-4xl text-center">
          Vamos planejar seu futuro
        </h1>
        <span className="text-4xl sm:text-5xl" aria-hidden="true">🐷</span>
      </div>
      <p className="text-muted-foreground text-sm mt-2 text-center max-w-md">
        Responda algumas questões para ter insights financeiros personalizados.
      </p>
    </div>
  )
}