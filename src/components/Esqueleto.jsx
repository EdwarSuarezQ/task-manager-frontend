const ANCHOS = ["w-3/4", "w-1/2", "w-2/3", "w-5/6", "w-1/3"];

export function Bloque({ className = "" }) {
  return <div className={`animate-pulse rounded bg-zinc-700 ${className}`} />;
}

function Anunciar({ texto, children, className = "" }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="w-full">
      <span className="sr-only">{texto}</span>
      <div aria-hidden="true" className={className}>
        {children}
      </div>
    </div>
  );
}

export function EsqueletoTarjetasTareas({ cantidad = 6 }) {
  return (
    <Anunciar
      texto="Cargando tareas..."
      className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
    >
      {Array.from({ length: cantidad }, (_, i) => (
        <div key={i} className="bg-zinc-800 w-full p-6 rounded-md shadow-md">
          <div className="flex justify-between items-start gap-4">
            <Bloque className={`h-7 ${ANCHOS[i % ANCHOS.length]}`} />
            <Bloque className="h-5 w-5 shrink-0" />
          </div>
          <Bloque className="mt-4 h-4 w-full" />
          <Bloque className="mt-2 h-4 w-2/3" />
          <div className="mt-8 grid grid-cols-1 sm:flex gap-2">
            <Bloque className="h-8 sm:w-20 rounded-md" />
            <Bloque className="h-8 sm:w-16 rounded-md" />
            <Bloque className="h-8 sm:w-24 rounded-md" />
          </div>
          <Bloque className="mt-4 h-4 w-3/4" />
        </div>
      ))}
    </Anunciar>
  );
}

export function EsqueletoInicio() {
  return (
    <Anunciar texto="Cargando el resumen..." className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      <Bloque className="h-10 w-64" />
      <Bloque className="mt-3 h-5 w-72 mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="bg-zinc-800 rounded-lg p-6 border border-zinc-700">
            <div className="flex items-center justify-between mb-4">
              <Bloque className="h-12 w-12 rounded-lg" />
              <Bloque className="h-9 w-10" />
            </div>
            <Bloque className="h-4 w-1/2" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {Array.from({ length: 2 }, (_, i) => (
          <div key={i} className="bg-zinc-800 rounded-lg p-6 border border-zinc-700">
            <Bloque className="h-6 w-48 mb-6" />
            <Bloque className="h-12 w-24" />
            <Bloque className="mt-4 h-3 w-full rounded-full" />
          </div>
        ))}
      </div>
      <div className="bg-zinc-800 rounded-lg p-6 border border-zinc-700">
        <Bloque className="h-6 w-44 mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Bloque className="h-16 rounded-lg" />
          <Bloque className="h-16 rounded-lg" />
        </div>
      </div>
    </Anunciar>
  );
}

export function EsqueletoFormulario() {
  return (
    <Anunciar texto="Cargando la tarea..." className="space-y-3 w-72 sm:w-80">
      <Bloque className="h-4 w-12" />
      <Bloque className="h-10 w-full rounded-md" />
      <Bloque className="h-4 w-24" />
      <Bloque className="h-24 w-full rounded-md" />
      <div className="grid grid-cols-2 gap-4">
        <Bloque className="h-14 rounded-md" />
        <Bloque className="h-14 rounded-md" />
      </div>
      <div className="flex gap-2 pt-2">
        <Bloque className="h-10 w-24 rounded-md" />
        <Bloque className="h-10 w-24 rounded-md" />
      </div>
    </Anunciar>
  );
}

export function EsqueletoDetalle() {
  return (
    <Anunciar
      texto="Cargando la tarea..."
      className="bg-zinc-800 max-w-md w-full mx-auto p-10 rounded-md"
    >
      <Bloque className="h-9 w-3/4 mb-6" />
      <Bloque className="h-4 w-full" />
      <Bloque className="mt-2 h-4 w-5/6" />
      <Bloque className="mt-2 h-4 w-2/3" />
      <Bloque className="mt-6 h-4 w-1/2 mb-8" />
      <Bloque className="h-10 w-36 rounded-md" />
    </Anunciar>
  );
}

export function EsqueletoUsuarios() {
  return (
    <Anunciar texto="Cargando usuarios..." className="px-4 py-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center mb-8">
        <Bloque className="h-9 w-80 max-w-full" />
        <Bloque className="mt-3 h-5 w-64 max-w-full" />
      </div>
      <Bloque className="h-10 w-full sm:w-72 rounded-md mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="bg-zinc-800 p-4 rounded-lg flex flex-col items-center">
            <Bloque className="h-4 w-28" />
            <Bloque className="mt-3 h-7 w-10" />
          </div>
        ))}
      </div>
      <div className="bg-zinc-800 rounded-lg divide-y divide-zinc-700">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="p-4 flex items-center gap-4">
            <Bloque className="h-10 w-10 rounded-full shrink-0" />
            <div className="flex-1">
              <Bloque className={`h-4 ${ANCHOS[i % ANCHOS.length]}`} />
              <Bloque className="mt-2 h-3 w-1/3" />
            </div>
            <Bloque className="hidden sm:block h-6 w-20 rounded-full" />
            <Bloque className="h-8 w-8 rounded-md" />
          </div>
        ))}
      </div>
    </Anunciar>
  );
}

export function EsqueletoPagina() {
  return (
    <Anunciar texto="Cargando..." className="max-w-7xl mx-auto px-4 py-8">
      <Bloque className="h-9 w-56 mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="bg-zinc-800 p-6 rounded-md">
            <Bloque className={`h-6 ${ANCHOS[i % ANCHOS.length]}`} />
            <Bloque className="mt-4 h-4 w-full" />
            <Bloque className="mt-2 h-4 w-2/3" />
          </div>
        ))}
      </div>
    </Anunciar>
  );
}
