"use client";

import Link from "next/link";
import {
  usePathname,
  useRouter
} from "next/navigation";

import {
  useEffect,
  useState
} from "react";

import Image from "next/image";

import {
  Building2,
  Users,
  LayoutDashboard,
  Truck,
  Package,
  Boxes,
  ShoppingCart,
  Receipt,
  ClipboardList,
  BookOpen,
  Factory,
  BarChart3,
  Brain,
  LogOut
} from "lucide-react";

interface Usuario {
  id?: string;
  nombre?: string;
  email?: string;
  rol?: string;
  empresa_id?: string;
}

export default function AppLayout({
  children
}: {
  children: React.ReactNode;
}) {

  const pathname = usePathname();
  const router = useRouter();

  const [usuario, setUsuario] =
    useState<Usuario | null>(null);

  const [cargando, setCargando] =
    useState(true);

  // CARGAR USUARIO

  useEffect(() => {

    try {

      const guardado =
        localStorage.getItem("usuario");

      if (guardado) {

        setUsuario(
          JSON.parse(guardado)
        );

      }

    } catch (error) {

      console.error(
        "Error cargando usuario:",
        error
      );

    } finally {

      setCargando(false);

    }

  }, []);

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

    router.replace("/login");

  };

  // PAGINAS PUBLICAS

  const rutasPublicas = [
    "/login",
    "/recuperar-password",
    "/restablecer-password"
  ];

  if (
    rutasPublicas.some(
      ruta =>
        pathname === ruta ||
        pathname.startsWith(`${ruta}/`)
    )
  ) {

    return <>{children}</>;

  }

  // ESTILOS DEL MENU

  const itemClass = (path: string) =>

    pathname === path

      ? "flex items-center gap-3 bg-[#D9FFFB] border border-[#A7F7EF] px-4 py-3 rounded-xl"

      : "flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-100";

  const iconClass = (path: string) =>

    pathname === path

      ? "text-[#12B7A6] stroke-[2.5]"

      : "text-slate-400";

  const textClass = (path: string) =>

    pathname === path

      ? "text-[#12B7A6] font-semibold"

      : "text-slate-600";

  const esSuperAdmin =
    usuario?.rol === "SUPER_ADMIN";

  const empresaActiva =
    usuario?.empresa_id || "Sin empresa";

  const menu = [

    {
      nombre: "Dashboard",
      path: "/dashboard",
      icono: LayoutDashboard
    },

    ...(esSuperAdmin
      ? [{
          nombre: "Empresas",
          path: "/empresas",
          icono: Building2
        }]
      : []),

    {
      nombre: "Usuarios",
      path: "/usuarios",
      icono: Users
    },

    {
      nombre: "Clientes",
      path: "/clientes",
      icono: Users
    },

    {
      nombre: "Proveedores",
      path: "/proveedores",
      icono: Truck
    },

    {
      nombre: "Productos",
      path: "/productos",
      icono: Package
    },

    {
      nombre: "Insumos",
      path: "/insumos",
      icono: Boxes
    },

    {
      nombre: "Compras",
      path: "/compras",
      icono: ShoppingCart
    },

    {
      nombre: "Ventas",
      path: "/ventas",
      icono: Receipt
    },

    {
      nombre: "Inventario",
      path: "/inventario",
      icono: ClipboardList
    },

    {
      nombre: "Recetas",
      path: "/recetas",
      icono: BookOpen
    },

    {
      nombre: "Producción",
      path: "/produccion",
      icono: Factory
    },

    {
      nombre: "Rentabilidad",
      path: "/rentabilidad",
      icono: BarChart3
    },

    {
      nombre: "Inteligencia de Negocio",
      path: "/inteligencia-negocio",
      icono: Brain
    }

  ];

  if (cargando) {

    return (
      <div className="p-8 text-slate-500">
        Cargando Amina...
      </div>
    );

  }

  if (!usuario || !localStorage.getItem("token")) {

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F7F9]">

        <div className="bg-white rounded-2xl border p-8 text-center space-y-4">

          <p className="text-slate-600">
            Debes iniciar sesión para continuar.
          </p>

          <Link
            href="/login"
            className="inline-block rounded-xl bg-[#12B7A6] px-5 py-3 text-white font-semibold"
          >
            Iniciar sesión
          </Link>

        </div>

      </div>
    );

  }

  return (

    <div className="flex min-h-screen bg-[#F6F7F9]">

      {/* SIDEBAR */}

      <aside
        className="
          w-64
          shrink-0
          bg-white
          border-r
          border-gray-200
          p-5
          flex
          flex-col
        "
      >

        {/* LOGO */}

        <div className="flex items-center gap-2 mb-6">

          <Image
            src="/favicon.ico"
            alt="Amina"
            width={56}
            height={56}
          />

          <div>

            <h1 className="text-3xl font-bold text-[#12B7A6] leading-none">
              Amina
            </h1>

            <p className="text-xs font-semibold text-slate-500 mt-1">
              Control de Gestión
            </p>

          </div>

        </div>

        {/* EMPRESA ACTIVA */}

        <div
          className="
            mb-6
            rounded-xl
            bg-[#F0FDFA]
            border
            border-[#CCFBF1]
            p-4
          "
        >

          <p className="text-xs text-slate-500 mb-1">
            Empresa activa
          </p>

          <p className="font-bold text-[#243746] break-words">
            {empresaActiva}
          </p>

          <p className="text-xs text-[#12B7A6] mt-2 font-semibold">
            {esSuperAdmin
              ? "Superadministrador"
              : usuario?.rol || "Usuario"}
          </p>

        </div>

        {/* MENU */}

        <nav className="flex-1 space-y-1">

          {menu.map((item) => {

            const Icono = item.icono;

            return (

              <Link
                key={item.path}
                href={item.path}
                className={itemClass(item.path)}
              >

                <Icono
                  size={22}
                  className={iconClass(item.path)}
                />

                <span className={textClass(item.path)}>
                  {item.nombre}
                </span>

              </Link>

            );

          })}

        </nav>

        {/* USUARIO */}

        <div className="border-t border-slate-200 pt-4 mt-6">

          <p className="text-sm font-semibold text-[#243746] break-words">
            {usuario?.nombre || "Usuario"}
          </p>

          <p className="text-xs text-slate-500 mt-1 break-all">
            {usuario?.email}
          </p>

        </div>

        {/* CERRAR SESION */}

        <button
          type="button"
          onClick={logout}
          className="
            mt-4
            flex
            items-center
            justify-center
            gap-2
            w-full
            bg-[#5DC1B9]
            hover:bg-[#4DAAA3]
            text-white
            font-medium
            rounded-xl
            py-3
          "
        >

          <LogOut size={18} />

          Cerrar sesión

        </button>

      </aside>

      {/* CONTENIDO */}

      <main className="flex-1 min-w-0 p-4 md:p-8 overflow-x-auto">

        {children}

      </main>

    </div>

  );

}