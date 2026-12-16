"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock } from "lucide-react";

const API_URL =
  "https://aminacontrol-api-729925860477.us-central1.run.app";

interface LoginData {
  email: string;
  password: string;
}

export default function LoginForm() {

  const router = useRouter();

  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: {
      isSubmitting,
      errors
    }
  } = useForm<LoginData>();

  const onSubmit = async (data: LoginData) => {

    try {

      setError("");

      const response = await axios.post(
        `${API_URL}/login`,
        {
          email: data.email.trim(),
          password: data.password
        }
      );

      if (
        !response.data?.token ||
        !response.data?.usuario
      ) {

        setError(
          "El servidor devolvió una respuesta inesperada."
        );

        return;

      }

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "usuario",
        JSON.stringify(
          response.data.usuario
        )
      );

      router.replace("/dashboard");

    } catch (err: unknown) {

      console.error(
        "Error al iniciar sesión:",
        err
      );

      if (axios.isAxiosError(err)) {

        const status = err.response?.status;

        if (status === 401) {

          setError(
            "Correo electrónico o contraseña incorrectos."
          );

        } else if (status === 500) {

          setError(
            "El servidor presenta un problema. Inténtalo nuevamente más tarde."
          );

        } else {

          setError(
            "No fue posible conectar con Amina."
          );

        }

      } else {

        setError(
          "Ocurrió un error inesperado."
        );

      }

    }

  };

  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >

      {/* CORREO */}

      <div>

        <label
          htmlFor="email"
          className="
            block
            text-sm
            font-medium
            text-slate-700
            mb-2
          "
        >
          Correo electrónico
        </label>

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
            id="email"
            type="email"
            autoComplete="email"
            placeholder="correo@empresa.cl"
            {...register("email", {
              required: "Ingresa tu correo electrónico"
            })}
            className="
              w-full
              border
              border-gray-200
              rounded-xl
              pl-12
              pr-4
              py-3
              bg-white
              focus:outline-none
              focus:ring-2
              focus:ring-[#B5FFFF]
            "
          />

        </div>

        {errors.email && (
          <p className="text-red-500 text-sm mt-2">
            {errors.email.message}
          </p>
        )}

      </div>

      {/* CONTRASEÑA */}

      <div>

        <div className="
          flex
          items-center
          justify-between
          mb-2
        ">

          <label
            htmlFor="password"
            className="
              text-sm
              font-medium
              text-slate-700
            "
          >
            Contraseña
          </label>

          <Link
            href="/recuperar-password"
            className="
              text-sm
              text-[#12B7A6]
              font-semibold
              hover:underline
            "
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <div className="relative">

          <Lock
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
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Ingresa tu contraseña"
            {...register("password", {
              required: "Ingresa tu contraseña"
            })}
            className="
              w-full
              border
              border-gray-200
              rounded-xl
              pl-12
              pr-4
              py-3
              bg-white
              focus:outline-none
              focus:ring-2
              focus:ring-[#B5FFFF]
            "
          />

        </div>

        {errors.password && (
          <p className="text-red-500 text-sm mt-2">
            {errors.password.message}
          </p>
        )}

      </div>

      {/* ERROR LOGIN */}

      {error && (
        <div
          role="alert"
          className="
            bg-red-50
            border
            border-red-200
            text-red-700
            rounded-xl
            p-4
            text-sm
          "
        >
          {error}
        </div>
      )}

      {/* BOTÓN ACCEDER */}

      <button
  type="submit"
  disabled={isSubmitting}
  className="
    w-full
    py-3
    rounded-xl
    bg-[#5DC1B9]
    hover:bg-[#4DAAA3]
    text-white
    font-semibold
    transition
    disabled:opacity-50
  "
>
  {isSubmitting
    ? "Ingresando..."
    : "Acceder"}
</button>
    </form>
  );
}