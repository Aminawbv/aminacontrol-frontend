export default function InteligenciaNegocioPage() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-4xl font-bold">
          Inteligencia de Negocio
        </h1>

        <p className="text-slate-500 mt-2">
          Analítica avanzada y control de gestión
        </p>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm">

        <iframe
          src="URL_DE_POWER_BI"
          width="100%"
          height="900"
          className="rounded-xl"
        />

      </div>

    </div>
  );
}