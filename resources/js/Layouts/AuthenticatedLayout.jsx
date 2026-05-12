import { useState } from "react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import NavLink from "@/Components/NavLink";
import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import HeaderLink from "@/Components/DashBoard/HeaderLink";
import Logo from "@/Components/Logo";
import { Link } from "@inertiajs/react";
import Footer from "@/Components/DashBoard/Footer";
import { LucideHouse } from "@/Components/Icons/LucideHouse";

export default function Authenticated({ user, header, children }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="fixed top-0 z-50 w-full text-center shadow-md bg-gradient-to-r from-green-400 via-green-500 to-green-700">
                <div className="container px-4 mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between h-20">
                        {/* Logo Section */}
                        <div className="flex items-center">
                            <HeaderLink
                                checkActive={false}
                                href="/"
                                className="flex items-center lg:flex-1"
                            >
                                <span className="sr-only">Alianza Sureña</span>
                                <img src="/logo-homeb.webp" alt="Alianza Sureña" className="w-16 h-auto" />                                
                            </HeaderLink>
                        </div>
                        {/* Navigation Links */}
                        <div className="hidden lg:flex lg:items-center lg:space-x-6 xl:space-x-10">
                            <NavLink
                                href={route("dashboard")}
                                active={route().current("dashboard")}
                                className="text-base font-bold tracking-wider text-white transition-colors duration-300 xl:text-lg hover:text-gray-200"
                            >
                                <h2 className="text-xl font-semibold leading-tight text-white">
                                    <div className="flex items-center">
                                        <i className="mr-2 fa-solid fa-house"></i>
                                        <span className="ml-2">Inicio</span>
                                    </div>
                                </h2>
                            </NavLink>
                            {user.role === "equipo" && (
                                <NavLink
                                    href="/equiposInvitados"
                                    active={route().current(
                                        "equiposInvitados.index"
                                    )}
                                    className="text-base font-bold tracking-wider text-white transition-colors duration-300 xl:text-lg hover:text-gray-200"
                                >
                                    <i className="mr-2 fa-solid fa-users"></i>
                                    Mis Equipos
                                </NavLink>
                            )}
                            {user.role === "admin" && (
                                <>
                                    <NavLink
                                        href={route("equipos.index")}
                                        active={route().current(
                                            "equipos.index"
                                        )}
                                        className="text-base font-bold tracking-wider text-white transition-colors duration-300 xl:text-lg hover:text-gray-200"
                                    >
                                        <i className="mr-2 fa-solid fa-users"></i>
                                        Mis Equipos
                                    </NavLink>
                                    <NavLink
                                        href={route("preTorneos.index")}
                                        active={route().current(
                                            "preTorneos.index"
                                        )}
                                        className="text-base font-bold tracking-wider text-white transition-colors duration-300 xl:text-lg hover:text-gray-200"
                                    >
                                        <i className="mr-2 fa-solid fa-flag"></i>
                                        Pre-Torneos
                                    </NavLink>
                                    <NavLink
                                        href={route("torneo.index")}
                                        active={route().current("torneo.index")}
                                        className="text-base font-bold tracking-wider text-white transition-colors duration-300 xl:text-lg hover:text-gray-200"
                                    >
                                        <i className="mr-2 fa-solid fa-medal"></i>
                                        Torneos
                                    </NavLink>
                                    <NavLink
                                        href={route("sistemaJuego.index")}
                                        active={route().current(
                                            "sistemaJuego.index"
                                        )}
                                        className="text-base font-bold tracking-wider text-white transition-colors duration-300 xl:text-lg hover:text-gray-200"
                                    >
                                        <i className="mr-2 fa-solid fa-gamepad"></i>
                                         Sistema de Juego
                                    </NavLink>
                                    <NavLink
                                        href={route("admin.register")}
                                        active={route().current(
                                            "admin.register"
                                        )}
                                        className="text-base font-bold tracking-wider text-white transition-colors duration-300 xl:text-lg hover:text-gray-200"
                                    >
                                        <i className="mr-2 fa-solid fa-user"></i>
                                         Nuevo Admin
                                    </NavLink>
                                </>
                            )}
                        </div>
                        {/* User Dropdown */}
                        <div className="hidden lg:flex lg:items-center lg:ml-6">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <span className="inline-flex rounded-md">
                                        <button
                                            type="button"
                                            className="inline-flex items-center px-4 py-2 text-base font-bold text-white transition duration-150 ease-in-out bg-transparent border border-transparent rounded-md xl:text-lg hover:bg-opacity-75"
                                        >
                                            <i className="mr-2 fa-solid fa-user"></i>
                                            {user.name.split(" ")[0]}
                                            <svg
                                                className="ml-2 -mr-0.5 h-5 w-5"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        </button>
                                    </span>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route("profile.edit")}>
                                        <i className="mr-2 fa-solid fa-user"></i>
                                        Perfil
                                    </Dropdown.Link>
                                    <Dropdown.Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                    >
                                        <i className="mr-2 fa-solid fa-door-open"></i>
                                        Cerrar Sesión
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                        {/* Mobile Menu Button */}
                        <div className="flex items-center -mr-2 lg:hidden">
                            <button
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        !showingNavigationDropdown
                                    )
                                }
                                className="inline-flex items-center justify-center p-2 text-white transition duration-150 ease-in-out rounded-md hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500"
                            >
                                <svg
                                    className="w-6 h-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? "inline-flex"
                                                : "hidden"
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? "inline-flex"
                                                : "hidden"
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation Dropdown */}
                <div
                    className={`lg:hidden ${
                        showingNavigationDropdown ? "block" : "hidden"
                    }`}
                >
                    <div className="pt-2 pb-3 space-y-1">
                        <ResponsiveNavLink
                            href={route("dashboard")}
                            active={route().current("dashboard")}
                        >
                            <i className="mr-2 fa-solid fa-house"></i>
                            Inicio
                        </ResponsiveNavLink>
                        {user.role === "equipo" && (
                            <ResponsiveNavLink href="/equiposInvitados">
                                <i className="mr-2 fa-solid fa-users"></i>
                                MIS EQUIPOS
                            </ResponsiveNavLink>
                        )}
                        {user.role === "admin" && (
                            <>
                                <ResponsiveNavLink
                                    href={route("equipos.index")}
                                    active={route().current("equipos.index")}
                                >
                                    <i className="mr-2 fa-solid fa-users"></i>{" "}
                                    MIS EQUIPOS
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route("preTorneos.index")}
                                    active={route().current("preTorneos.index")}
                                >
                                    <i className="mr-2 fa-solid fa-flag"></i>
                                    PRE-TORNEOS
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route("torneo.index")}
                                    active={route().current("torneo.index")}
                                >
                                    <i className="mr-2 fa-solid fa-medal"></i>
                                    TORNEOS
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route("sistemaJuego.index")}
                                    active={route().current(
                                        "sistemaJuego.index"
                                    )}
                                >
                                    <i className="mr-2 fa-solid fa-gamepad"></i>
                                    SISTEMA DE JUEGO
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route("admin.register")}
                                    active={route().current("admin.register")}
                                >
                                    <i className="mr-2 fa-solid fa-user"></i>
                                    REGISTRAR ADMIN
                                </ResponsiveNavLink>
                            </>
                        )}
                    </div>

                    <div className="pt-4 pb-1 border-t border-gray-200">
                        <div className="px-4">
                            <div className="text-base font-medium text-gray-800">
                                <i className="mr-2 fa-solid fa-user"></i>
                                {user.name.split(" ")[0]}
                            </div>
                            <div className="text-sm font-medium text-gray-500">
                                {user.email}
                            </div>
                        </div>

                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route("profile.edit")}>
                                <i className="mr-2 fa-solid fa-user"></i>
                                PERFIL
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                method="post"
                                href={route("logout")}
                                as="button"
                            >
                                <i className="mr-2 fa-solid fa-door-open"></i>
                                CERRAR SESIÓN
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="mt-20 bg-white shadow">
                    <div className="container px-4 py-6 mx-auto sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main className="pt-20">{children}</main>
            <Footer />
        </div>
    );
}
