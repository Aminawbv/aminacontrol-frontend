"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";




export default function DashboardPage() {

  const [data, setData] = useState<any>(null);

  const [topProductos, setTopProductos] =
    useState<any[]>([]);

  const [productoRentable, setProductoRentable] =
    useState<any>(null);

  useEffect(() => {

  const cargarDashboard = async () => {

    try {

      const usuario = JSON.parse(
        localStorage.getItem("usuario") || "{}"
      );

      const response =
        await axios.get(
          "https://aminacontrol-api-729925860477.us-central1.run.app/dashboard",
          {
            params: {
              empresa_id:
                usuario.empresa_id
            }
          }
        );

      const topResponse =
        await axios.get(
          "https://aminacontrol-api-729925860477.us-central1.run.app/top-productos",
          {
            params: {
              empresa_id:
                usuario.empresa_id
            }
          }
        );

      const rentableResponse =
        await axios.get(
          "https://aminacontrol-api-729925860477.us-central1.run.app/producto-mas-rentable",
          {
            params: {
              empresa_id:
                usuario.empresa_id
            }
          }
        );

      setData(
        response.data
      );

      setTopProductos(
        topResponse.data
      );

      setProductoRentable(
        rentableResponse.data
      );

    } catch (error) {

      console.error(error);

    }

  };

  cargarDashboard();

}, []);

  if (!data) {
    return <p>Cargando dashboard...</p>;
  }

 
return (

  <div className="space-y-8">

    <div>

      <h1 className="text-4xl font-bold text-[#243746]">
        Panel de Control
      </h1>

      <p className="text-lg
  font-semibold
  text-slate-500">
        Indicadores clave del negocio
      </p>

    </div>

    {/* KPI PRINCIPALES */}

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">

        <div className="h-1 bg-[#12B7A6]" />

        <div className="p-6">

          <p className="text-lg
  font-semibold
  text-slate-500">
            Ventas Totales
          </p>

          <h2 className="text-4xl font-bold mt-3">
            ${data.ventas_mes?.toLocaleString("es-CL")}
          </h2>

        </div>

      </div>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">

        <div className="h-1 bg-[#4F83CC]" />

        <div className="p-6">

          <p className="text-lg
  font-semibold
  text-slate-500">
            Compras Totales
          </p>

          <h2 className="text-4xl font-bold mt-3">
            ${data.compras_mes?.toLocaleString("es-CL")}
          </h2>

        </div>

      </div>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">

        <div className="h-1 bg-[#8B5CF6]" />

        <div className="p-6">

          <p className="text-lg
  font-semibold
  text-slate-500">
            Resultado Operacional
          </p>

          <h2 className="text-4xl font-bold mt-3">
            ${data.resultado_operacional?.toLocaleString("es-CL")}
          </h2>

        </div>

      </div>

      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">

        <div className="h-1 bg-[#4A5568]" />

        <div className="p-6">

          <p className="text-lg
  font-semibold
  text-slate-500">
            Movimientos
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {data.movimientos}
          </h2>

        </div>

      </div>

    </div>

{/* IVA */}

<div className="grid md:grid-cols-3 gap-6">

  <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">

    <div className="h-1 bg-[#10B981]" />

    <div className="p-6">

      <p className="text-slate-500 font-medium">
        IVA Compras
      </p>

      <h2 className="text-3xl font-bold mt-3">
        $
        {Number(
          data.iva_compras || 0
        ).toLocaleString("es-CL")}
      </h2>

    </div>

  </div>

  <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">

    <div className="h-1 bg-[#3B82F6]" />

    <div className="p-6">

      <p className="text-slate-500 font-medium">
        IVA Ventas
      </p>

      <h2 className="text-3xl font-bold mt-3">
        $
        {Number(
          data.iva_ventas || 0
        ).toLocaleString("es-CL")}
      </h2>

    </div>

  </div>

  <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">

    <div className="h-1 bg-[#F97316]" />

    <div className="p-6">

      <p className="text-slate-500 font-medium">
        IVA por Pagar
      </p>

      <h2
        className={
          data.iva_por_pagar >= 0
            ? "text-3xl font-bold mt-3 text-[#F97316]"
            : "text-3xl font-bold mt-3 text-[#10B981]"
        }
      >
        $
        {Number(
          data.iva_por_pagar || 0
        ).toLocaleString("es-CL")}
      </h2>

    </div>

  </div>

</div>

    {/* BLOQUES INFERIORES */}

<div className="grid xl:grid-cols-2 gap-6">

  <Link
    href="/inventario"
    className="block"
  >

    <div
      className="
      bg-white
      border
      border-[#E5E7EB]
      rounded-2xl
      shadow-sm
      overflow-hidden
      "
    >

      <div className="h-1 bg-[#DC2626]" />

      <div className="p-6">

        <h2 className="text-xl font-semibold">
          Estado de Inventario
        </h2>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between">
            <span className="text-slate-500">
              🔴 Productos Críticos
            </span>

            <span className="font-bold text-red-600">
              {data.productos_criticos}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              🟡 Productos Bajo Stock
            </span>

            <span className="font-bold text-yellow-600">
              {data.productos_bajo}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              🔴 Insumos Críticos
            </span>

            <span className="font-bold text-red-600">
              {data.insumos_criticos}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              🟡 Insumos Bajo Stock
            </span>

            <span className="font-bold text-yellow-600">
              {data.insumos_bajo}
            </span>
          </div>

        </div>

      </div>

    </div>

  </Link>

  <div
    className="
    bg-white
    border
    border-[#E5E7EB]
    rounded-2xl
    shadow-sm
    overflow-hidden
    "
  >

    <div className="h-1 bg-[#12B7A6]" />

    <div className="p-6">

      <h2 className="text-xl font-semibold mb-4">
        Top Productos Vendidos
      </h2>

      <ul>

        {topProductos.map((producto, index) => (

          <li
            key={index}
            className="
            flex
            justify-between
            py-3
            border-b
            border-slate-100
            "
          >

            <span>
              {producto.nombre}
            </span>

            <span className="font-semibold">
              {producto.cantidad_vendida}
            </span>

          </li>

        ))}

      </ul>

    </div>

  </div>

</div>

{/* PRODUCTO MAS RENTABLE */}

<div
  className="
  bg-white
  border
  border-[#E5E7EB]
  rounded-2xl
  shadow-sm
  overflow-hidden
  "
>

  <div className="h-1 bg-yellow-500" />

  <div className="p-8">

  <div className="text-4xl mb-4">
    🏆
  </div>

  <h2 className="text-lg text-slate-500">
    Producto Más Rentable
  </h2>

  <p className="text-3xl font-bold mt-2">
    {productoRentable?.nombre || "-"}
  </p>

  <p className="text-[#12B7A6] text-xl font-bold mt-3">
    {Number(
      productoRentable?.margen_porcentaje || 0
    ).toFixed(2)}
    %
  </p>

</div>

  </div>

</div>


);
}