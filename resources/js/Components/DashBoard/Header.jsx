import { useState } from "react";
import { Dialog, Popover } from "@headlessui/react";
import { Link } from "@inertiajs/react";
import FlyoutMenu from "@/Components/FlyoutMenu";
import { Bars3Icon, XMarkIcon, PhoneIcon, PlayCircleIcon, ArrowPathIcon } from "@heroicons/react/24/outline";
import HeaderLink from "@/Components/DashBoard/HeaderLink";
import Logo from "@/Components/Logo";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { LucideHouse } from "@/Components/Icons/LucideHouse";
import { LucideCalendar } from "@/Components/Icons/LucideCalendar";
import { LucideZap } from "@/Components/Icons/LucideZap";
import { LucideFlag } from "@/Components/Icons/LucideFlag";

const callsToAction = [
    { name: "Watch Demo", href: "#", icon: PlayCircleIcon },
    { name: "Contact Sales", href: "#", icon: PhoneIcon },
];

function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
}

export default function Header({ auth }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 z-50 w-full bg-green-700">
            {/* Barra superior */}
            <div className="text-xs text-white bg-green-500 sm:text-sm">
                <div className="container flex items-center justify-center px-4 py-2 mx-auto">
                    <span className="flex items-center">
                        <i className="mr-2 fa-brands fa-whatsapp"></i>
                        <span className="font-bold">Contáctenos por WhatsApp : {" "}</span>
                    </span>
                    <a
                        href="https://wa.me/573183773718"
                        className="hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        (+57) 318-3773718
                    </a>
                </div>
            </div>
            
            {/* Menú de navegación */}
            <nav className="flex items-center justify-between p-4 mx-auto max-w-7xl lg:px-8">
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white hover:bg-green-600"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <span className="sr-only">Abrir menú</span>
                        <Bars3Icon className="w-8 h-8" aria-hidden="true" />
                    </button>
                </div>
                
                <a href="/" className="flex items-center">
                    <span className="sr-only">Alianza Sureña</span>
                    <Logo className="w-auto h-10 sm:h-14" />
                </a>

                <Popover.Group className="hidden lg:flex lg:gap-x-8">
                    <HeaderLink
                        href="/"
                        className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600 hover:scale-105"
                    >
                        <LucideHouse className="mr-2" />
                        Inicio
                    </HeaderLink>
                    <HeaderLink
                        href="/listarTorneos"
                        className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600 hover:scale-105"
                    >
                        <LucideCalendar className="mr-2" />
                        Próximos Torneos
                    </HeaderLink>
                    <HeaderLink
                        href="/torneosIniciados"
                        className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600 hover:scale-105"
                    >
                        <LucideZap className="mr-2" />
                        Torneos en Curso
                    </HeaderLink>
                    <HeaderLink
                        href="/finalizadosTorneos"
                        className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600 hover:scale-105"
                    >
                        <LucideFlag className="mr-2" />
                        Torneos Finalizados
                    </HeaderLink>
                    <FlyoutMenu auth={auth} />
                </Popover.Group>
            </nav>

            {/* Menú móvil */}
            <Dialog
                as="div"
                className="lg:hidden"
                open={mobileMenuOpen}
                onClose={setMobileMenuOpen}
            >
                <div className="fixed inset-0 z-10 bg-black bg-opacity-25" />
                <Dialog.Panel className="fixed inset-y-0 right-0 z-10 w-full px-6 py-6 overflow-y-auto bg-green-700 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                    <div className="flex items-center justify-between">
                        <HeaderLink href="/" className="flex items-center">
                            <Logo className="w-auto h-12 sm:h-16" />
                        </HeaderLink>
                        <button
                            type="button"
                            className="rounded-md p-2.5 text-white hover:bg-red-600 focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <span className="sr-only">Cerrar menú</span>
                            <XMarkIcon className="w-8 h-8" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="mt-6">
                        <div className="space-y-6">
                            <Link
                                href="/"
                                className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600"
                            >
                                <LucideHouse className="mr-2" />
                                Inicio
                            </Link>
                            <Link
                                href="/listarTorneos"
                                className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600"
                            >
                                <LucideCalendar className="mr-2" />
                                Próximos Torneos
                            </Link>
                            <Link
                                href="/torneosIniciados"
                                className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600"
                            >
                                <LucideZap className="mr-2" />
                                Torneos en Curso
                            </Link>
                            <Link
                                href="/finalizadosTorneos"
                                className="flex items-center px-3 py-2 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-green-600"
                            >
                                <LucideFlag className="mr-2" />
                                Torneos Finalizados
                            </Link>
                            <FlyoutMenu auth={auth} />
                        </div>
                    </div>
                </Dialog.Panel>
            </Dialog>

            {/* Menú inferior móvil */}
            <nav className="fixed bottom-0 left-0 right-0 flex items-center justify-around py-3 bg-green-500 md:hidden">
                <a
                    href="tel:+573183773718"
                    className="flex flex-col items-center text-white transition duration-300 ease-in-out hover:text-green-200"
                >
                    <PhoneIcon className="w-6 h-6 mb-1" aria-hidden="true" />
                    <span className="text-xs">Llamar</span>
                </a>
                <a
                    href="https://wa.me/573183773718"
                    className="flex flex-col items-center text-white transition duration-300 ease-in-out hover:text-green-200"
                >
                    <ArrowPathIcon className="w-6 h-6 mb-1" aria-hidden="true" />
                    <span className="text-xs">WhatsApp</span>
                </a>
            </nav>
        </header>
    );
}
