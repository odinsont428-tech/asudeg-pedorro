import { Fragment } from "react";
import { Popover, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Link } from "@inertiajs/react";
import HeaderLink from "@/Components/DashBoard/HeaderLink";
import { LucideHouse } from "./Icons/LucideHouse";
import { LucideLogIn } from "./Icons/LucideLogIn";
import { LucideUserRoundPen } from "./Icons/LucideUserRoundPen";
import { LucideUserRoundX } from "./Icons/clise";

export default function FlyoutMenu({ auth }) {
    return (
        <Popover className="relative">
            <Popover.Button className="inline-flex items-center text-sm font-medium text-gray-900 gap-x-1 focus:outline-none focus:ring-2 focus:ring-green-600">
                {auth.user ? (
                    <>
                        <span className="hover:underline">
                            {auth.user.name.split(" ")[0]}
                        </span>
                        <ChevronDownIcon className="w-5 h-5" aria-hidden="true" />
                    </>
                ) : (
                    <div className="flex items-center text-xl font-semibold leading-tight text-black hover:underline">
                        <LucideLogIn />
                        <span className="ml-2">Iniciar Sesión</span>
                        <ChevronDownIcon className="w-5 h-5 ml-1" aria-hidden="true" />
                    </div>
                )}
            </Popover.Button>

            <Transition
                as={Fragment}
                enter="transition ease-out duration-200"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
            >
                <Popover.Panel className="absolute z-10 w-48 mt-2 transform -translate-x-1/2 shadow-lg left-1/2 rounded-xl ring-1 ring-black ring-opacity-5">
                    <div className="p-4 bg-green-500 bg-opacity-70 rounded-3xl">
                        {auth.user ? (
                            <>
                                <HeaderLink
                                    href={route("dashboard")}
                                    className="flex items-center text-sm font-medium text-gray-900 hover:underline"
                                >
                                    <LucideHouse className="mr-2" />
                                    Panel Inicio
                                    <span className="ml-auto text-gray-500">&rarr;</span>
                                </HeaderLink>
                                <div className="mt-2">
                                    <Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                        className="flex items-center text-sm font-medium text-gray-900 hover:underline"
                                    >
                                        <LucideUserRoundX className="mr-2"/>
                                         Cerrar Sesión
                                    </Link>
                                </div>
                            </>
                        ) : (
                            <>
                                <div>
                                    <Link
                                        href={route("login")}
                                        className="flex items-center text-sm font-medium text-gray-900 hover:underline"
                                    >
                                        <LucideLogIn className="mr-2" />
                                        Iniciar Sesión
                                    </Link>
                                </div>
                                <div className="mt-2">
                                    <Link
                                        href={route("register")}
                                        className="flex items-center text-sm font-medium text-gray-900 hover:underline"
                                    >
                                        <LucideUserRoundPen className="mr-2" />
                                        Registrarse
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </Popover.Panel>
            </Transition>
        </Popover>
    );
}
