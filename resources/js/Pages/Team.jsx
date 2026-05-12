import React from "react";
import { Head } from "@inertiajs/react";
import Header from "@/Components/DashBoard/Header";
import Footer from "@/Components/DashBoard/Footer";

export default function Team({ auth, equipo }) {
    if (!equipo || equipo.length === 0) {
        return (
            <>
                <Head title="Equipo" />
                <Header auth={auth} />
                <div className="flex flex-col min-h-screen bg-gray-900 mt-36">
                    <main className="flex-grow">
                        <div className="bg-[#FFD8B1] py-8">
                            <div className="container px-4 mx-auto text-center">
                                <p className="text-gray-700">
                                    No hay información del equipo disponible.
                                </p>
                            </div>
                        </div>
                    </main>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Head title="Equipo" />
            <Header auth={auth} />
            <div className="flex flex-col min-h-screen bg-gray-900 mt-36">
                <main className="flex-grow">
                    {/* Encabezado del Equipo */}
                    <div className="bg-[#FFD8B1] py-8">
                        <div className="container px-4 mx-auto text-center">
                            <img
                                src={`${equipo[0].escudoEquipo}`}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "/escudo.svg";
                                    e.target.style.filter = "brightness(0.5)";
                                }}
                                alt="Escudo del Equipo"
                                className="mx-auto mb-4"
                                style={{ width: '100px', height: 'auto' }}
                            />
                            <p className="text-gray-700">
                                Presentando a los miembros del equipo
                            </p>
                            <h1 className="mb-2 text-4xl font-bold text-gray-900">
                                {equipo[0].nombreEquipo}
                            </h1>
                        </div>
                    </div>

                    <div className="py-8 bg-gray-900">
                        <div className="container px-4 mx-auto">
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {equipo.map((player, index) => (
                                    <div
                                        key={index}
                                        className="w-[85.6mm] h-[60mm] bg-white rounded-lg shadow-lg overflow-hidden border-2 border-gray-300 print:shadow-none print:border-0 transition-transform duration-300 transform hover:scale-105 hover:shadow-2xl"
                                    >
                                        {/* Fondo con los colores de la bandera colombiana */}
                                        <div className="relative h-full">
                                            <div className="absolute inset-0 bg-gradient-to-b from-yellow-400 via-blue-500 to-red-500 opacity-20"></div>
                                            
                                            {/* Contenido del carnet */}
                                            <div className="relative flex flex-col h-full">
                                                {/* Banner superior */}
                                                <div className="p-1 text-xs font-bold text-center text-blue-900 bg-yellow-400">
                                                    <span>{equipo[0].nombreEquipo}</span>
                                                </div>

                                                <div className="flex flex-col justify-between flex-grow p-2">
                                                    <div className="flex items-start justify-between">
                                                        {/* Foto del jugador */}
                                                        <div className="w-1/3 bg-white rounded p-0.5 shadow">
                                                            <img 
                                                                src={`/storage/${player.foto}`} 
                                                                onError={(e) => {
                                                                    e.target.onerror = null;
                                                                    e.target.src = "/soccer-player.svg";
                                                                }}
                                                                alt={player.nombreCompleto} 
                                                                className="object-cover w-full h-32 rounded"
                                                            />
                                                        </div>
                                                        
                                                        {/* Información del jugador */}
                                                        <div className="w-2/3 pl-2">
                                                            <h2 className="text-sm font-bold text-blue-900 truncate">{player.nombreCompleto}</h2>
                                                            <p className="text-xs text-blue-800 truncate">{player.equipo}</p>
                                                            {/*<p className="text-xs text-blue-800">ID: {player.id}</p>*/}
                                                        </div>
                                                    </div>

                                                    {/* Estadísticas del jugador */}
                                                    <div className="flex items-center justify-around p-1 mt-1 bg-blue-100 rounded">
                                                        <div className="flex items-center">
                                                            <span className="text-xs font-semibold text-blue-900">Goles: {player.golesTotales}</span>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <span className="text-xs font-semibold text-yellow-500">TA: {player.tarjetasAmarillasTotales}</span>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <span className="text-xs font-semibold text-red-500">TR: {player.tarjetasRojasTotales}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Banner inferior */}
                                                <div className="flex items-center justify-center p-1 text-xs text-center text-white bg-red-500">
                                                    <span className="font-semibold"> Alianza Sureña </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </>
    );
}
