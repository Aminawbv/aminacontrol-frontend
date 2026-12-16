"use client";

import { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { Mail, ArrowLeft } from "lucide-react";

const API_URL =
  "https://aminacontrol-api-729925860477.us-central1.run.app";

export default function RecuperarPasswordPage() {

  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");

  const recuperar = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    if (!email.trim()) {
      setError("Ingresa tu correo electrónico.");
      return;
    }

    try {

      setEnviando(true);
      setError("");

      await axios.post(
        `${API_URL}/auth/forgot-password`,
        {
          email: email.trim()
        }
      );

      setEnviado(true);

    } catch (err) {

      console.error(
        "Error al solicitar recuperación:",
        err
      );

      setError(
        "No fue posible procesar la solicitud. Inténtalo nuevamente."
      );

    } finally {

      setEnviando(false);

    }

  };

  return (

    <div className="
      min-h-screen
      bg-[#F6F7F9]
      flex
      items-center
      justify-center
      px-4
    ">

      <div className="
        w-full
        max-w-md
        bg-white
        rounded-3xl
        border
        border-gray-200
        shadow-sm
        p-8
      ">

        <h1 className="
          text-3xl
          font-bold
          text-[#243746]
          mb-3
        ">
          Recuperar contraseña
        </h1>

        <p className="
          text-slate-500
          mb-8
        ">
          Ingresa tu correo electrónico para
          solicitar un enlace de recuperación.
        </p>

        {!enviado ? (

          <form
            onSubmit={recuperar}
            className="space-y-5"
          >

            <div className="relative">

              <Mail
                size={20}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-slate-400
                "
              />

              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="correo@empresa.cl"
                className="
                  w-full
                  border
                  border-gray-200
                  rounded-xl
                  pl-12
                  pr-4
                  py-3
                  focus:outline-none
                  focus:ring-2
                  focus:ring-[#B5FFFF]
                "
              />

            </div>

            {error && (

              <p
                role="alert"
                className="text-sm text-red-600"
              >
                {error}
              </p>

            )}

            <button
              type="submit"
              disabled={enviando}
              className="
                w-full
                py-3
                rounded-xl
                bg-[#12B7A6]
                text-white
                font-semibold
                hover:bg-[#0FA596]
                disabled:opacity-50
              "
            >

              {enviando
                ? "Procesando..."
                : "Solicitar recuperación"}

            </button>

          </form>

        ) : (

          <div className="
            rounded-xl
            bg-green-50
            border
            border-green-200
            p-5
            text-green-700
          ">

            Si el correo está registrado,
            recibirás las instrucciones
            para recuperar tu contraseña.

          </div>

        )}

        <Link
          href="/login"
          className="
            flex
            items-center
            justify-center
            gap-2
            mt-8
            text-[#12B7A6]
            font-semibold
          "
        >

          <ArrowLeft size={18} />

          Volver al inicio de sesión

        </Link>

      </div>

    </div>

  );

}