"use client";

import { useEffect, useState } from "react";
import axios from "axios";

const API_URL =
  "https://aminacontrol-api-729925860477.us-central1.run.app";

interface Empresa {
  empresa_id: string;
  nombre_comercial: string;
  rubro?: string;
  ciudad?: string;
  activo?: boolean;
}

export default function EmpresasListado() {

  const [empresas, setEmpresas] =
    useState<Empresa[]>([]);

  const [cargando, setCargando] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {

    const cargarEmpresas = async () => {

      try {

        setCargando(true);
        setError("");

        // Obtener token de sesión

        const token =
          localStorage.getItem("token");

        if (!token) {

          setError(
            "Sesión no encontrada. Inicia sesión nuevamente."
          );

          return;
        }

        // Consultar empresas con JWT

        const response = await axios.get(
          `${API_URL}/empresas`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        // Validar respuesta

        if (Array.isArray(response.data)) {

          setEmpresas(response.data);

        } else {

          setEmpresas([]);

          setError(
            "El servidor devolvió una respuesta inesperada."
          );

        }

      } catch (err: unknown) {

        console.error(
          "Error cargando empresas:",
          err
        );

        if (axios.isAxiosError(err)) {

          const status = err.response?.status;

          if (status === 401) {

            setError(
              "Tu sesión ha caducado. Cierra sesión e inicia nuevamente."
            );

          } else if (status === 403) {

            setError(
              "No tienes permisos para consultar empresas."
            );

          } else {

            setError(
              "No fue posible cargar las empresas registradas."
            );

          }

        } else {

          setError(
            "Ocurrió un error inesperado."
          );

        }

      } finally {

        setCargando(false);

      }

    };

    cargarEmpresas();

  }, []);

  return (

    <div className="
      mt-8
      bg-white
      rounded-2xl
      border
      border-[#E5E7EB]
      p-6
      shadow-sm
    ">

      {/* ENCABEZADO */}

      <div className="
        flex
        items-center
        justify-between
        mb-6
      ">

        <div>

          <h2 className="
            text-xl
            font-bold
            text-[#243746]
          ">
            Empresas Registradas
          </h2>

          <p className="
            text-sm
            text-slate-500
            mt-1
          ">
            Administración de empresas de Amina
          </p>

        </div>

        <span className="
          px-4
          py-2
          rounded-xl
          bg-[#E8FAF7]
          text-[#12B7A6]
          font-semibold
          text-sm
        ">

          {empresas.length} empresas

        </span>

      </div>

      {/* CARGANDO */}

      {cargando && (

        <div className="
          text-center
          py-10
          text-slate-500
        ">
          Cargando empresas...
        </div>

      )}

      {/* ERROR */}

      {!cargando && error && (

        <div
          role="alert"
          className="
            bg-red-50
            border
            border-red-200
            text-red-700
            rounded-xl
            p-4
            mb-6
          "
        >

          {error}

        </div>

      )}

      {/* SIN EMPRESAS */}

      {!cargando &&
        !error &&
        empresas.length === 0 && (

        <div className="
          text-center
          py-10
          text-slate-500
        ">

          No hay empresas registradas.

        </div>

      )}

      {/* TABLA */}

      {!cargando &&
        !error &&
        empresas.length > 0 && (

        <div className="overflow-x-auto">

          <table className="
            w-full
            min-w-[600px]
          ">

            <thead>

              <tr className="
                bg-slate-50
                border-b
                border-slate-200
              ">

                <th className="
                  p-4
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                ">
                  ID Empresa
                </th>

                <th className="
                  p-4
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                ">
                  Nombre Comercial
                </th>

                <th className="
                  p-4
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                ">
                  Rubro
                </th>

                <th className="
                  p-4
                  text-left
                  text-sm
                  font-semibold
                  text-slate-600
                ">
                  Ciudad
                </th>

              </tr>

            </thead>

            <tbody>

              {empresas.map((empresa) => (

                <tr
                  key={empresa.empresa_id}
                  className="
                    border-b
                    border-slate-100
                    hover:bg-slate-50
                    transition-colors
                  "
                >

                  <td className="
                    p-4
                    font-semibold
                    text-[#243746]
                  ">

                    {empresa.empresa_id}

                  </td>

                  <td className="
                    p-4
                    text-slate-700
                  ">

                    {empresa.nombre_comercial}

                  </td>

                  <td className="p-4">

                    <span className="
                      inline-block
                      px-3
                      py-1
                      rounded-full
                      bg-[#E8FAF7]
                      text-[#12B7A6]
                      text-sm
                      font-medium
                    ">

                      {empresa.rubro || "Sin rubro"}

                    </span>

                  </td>

                  <td className="
                    p-4
                    text-slate-600
                  ">

                    {empresa.ciudad || "-"}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}