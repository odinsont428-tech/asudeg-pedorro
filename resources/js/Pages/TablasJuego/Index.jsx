import React from "react";
import { Link, Head } from "@inertiajs/react";
import Footer from "@/Components/DashBoard/Footer";
import Header from "@/Components/DashBoard/Header";
import Gallery from "@/Components/Gallery";
import html2pdf from "html2pdf.js";

export default function Index({ auth, torneo, programaciones_faces, gallery }) {
    // Agrupar partidos e imágenes por nombreFase
    const groupedByFase = programaciones_faces.reduce((acc, programacion) => {
        const { nombreFase } = programacion;
        if (!acc[nombreFase]) {
            acc[nombreFase] = { partidos: [], imagenes: [] };
        }
        acc[nombreFase].partidos.push(programacion);
        return acc;
    }, {});

    // Añadir imágenes correspondientes a cada fase
    gallery.forEach((imagen) => {
        const { nombreFase } = imagen;
        if (groupedByFase[nombreFase]) {
            groupedByFase[nombreFase].imagenes.push(imagen);
        }
    });

    // Ordenar partidos por fecha y hora
    Object.keys(groupedByFase).forEach((fase) => {
        groupedByFase[fase].partidos.sort((a, b) => {
            const dateA = new Date(`${a.FechaPartido} ${a.HoraPartido}`);
            const dateB = new Date(`${b.FechaPartido} ${b.HoraPartido}`);
            return dateA - dateB;
        });
    });

    // Agrupar partidos por fecha dentro de cada fase
    const groupedByFaseAndDate = Object.keys(groupedByFase).reduce(
        (acc, fase) => {
            acc[fase] = groupedByFase[fase].partidos.reduce(
                (acc, programacion) => {
                    const { FechaPartido } = programacion;
                    if (!acc[FechaPartido]) {
                        acc[FechaPartido] = [];
                    }
                    acc[FechaPartido].push(programacion);
                    return acc;
                },
                {}
            );
            return acc;
        },
        {}
    );

    const formatDate = (dateString) => {
        const options = { day: "numeric", month: "long", year: "numeric" };
        return new Date(dateString).toLocaleDateString("es-CO", options);
    };

    const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(":");
        return new Date(1970, 0, 1, hours, minutes).toLocaleTimeString(
            "es-CO",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            }
        );
    };

    const orderedFases = Object.keys(groupedByFaseAndDate).sort((a, b) => {
        const firstMatchA =
            groupedByFaseAndDate[a][Object.keys(groupedByFaseAndDate[a])[0]][0];
        const firstMatchB =
            groupedByFaseAndDate[b][Object.keys(groupedByFaseAndDate[b])[0]][0];
        return (
            new Date(firstMatchA.FechaPartido) -
            new Date(firstMatchB.FechaPartido)
        );
    });

    // Handler para descargar solo los partidos como PDF
    const handleDownloadPDF = () => {
        const element = document.getElementById("pdf-matches");
        if (!element) return;
        const opt = {
            // usar mm como unidad y márgenes en mm para mayor control
            margin: [10, 10, 10, 10],
            filename: `${torneo?.nombreTorneo ?? 'partidos'}_partidos.pdf`,
            image: { type: "jpeg", quality: 0.95 },
            // escala moderada: evita textos extremadamente grandes en canvas
            html2canvas: { scale: 1.5, useCORS: true, logging: false },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
            pagebreak: { mode: "css" },
        };
        html2pdf().set(opt).from(element).save();
    };

    return (
        <>
            <Header auth={auth} />
            <Head title="Partidos" />
            <div className="flex flex-col min-h-screen bg-gray-100 my-28">
                <main className="container flex-grow px-4 py-8 mx-auto">
                    <div className="mb-10 text-center">
                        <img
                            src={`/storage/${torneo.imgBannerSuperior}`}
                            alt={torneo.nombreTorneo}
                            className="mx-auto max-h-60"
                        />
                        <h2 className="mt-4 text-xl font-bold">
                            {torneo.nombreTorneo}
                        </h2>
                        <p className="text-sm">
                            {formatDate(torneo.fechaInicio)} al{" "}
                            {formatDate(torneo.fechaFin)}
                        </p>
                        {/* Botón para descargar PDF solo de los partidos */}
                        <div className="mt-4">
                            <button
                                onClick={handleDownloadPDF}
                                className="inline-flex items-center px-4 py-2 text-white transition bg-blue-600 rounded-md shadow hover:bg-blue-700"
                                title="Descargar PDF de todos los partidos"
                            >
                                <svg
                                    className="w-4 h-4 mr-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16"
                                    />
                                </svg>
                                Descargar PDF (partidos)
                            </button>
                        </div>
                    </div>

                    <div id="pdf-matches">
                    {orderedFases.map((fase, index) => (
                        <div key={index} className="mb-12">
                            <h3 className="py-2 text-lg font-semibold text-center text-white bg-blue-600 rounded-md shadow-md">
                                Fase: {fase}
                            </h3>

                            {Object.keys(groupedByFaseAndDate[fase]).map(
                                (fecha, subIndex) => (
                                    <div key={subIndex} className="mt-6">
                                        <h4 className="mb-2 font-medium text-center text-md">
                                            Fecha: {fecha || "Por definir"}
                                        </h4>
                                        <div className="overflow-x-auto">
                                            <table className="w-full bg-white rounded-lg shadow-lg table-auto">
                                                <thead>
                                                    <tr className="text-white bg-gray-800">
                                                        <th className="px-4 py-2">
                                                            Hora
                                                        </th>
                                                        <th className="px-4 py-2">
                                                            Equipo Local
                                                        </th>
                                                        <th className="px-4 py-2">
                                                            Marcador
                                                        </th>
                                                        <th className="px-4 py-2">
                                                            Equipo Visitante
                                                        </th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {groupedByFaseAndDate[fase][
                                                        fecha
                                                    ].map(
                                                        (programacion, idx) => (
                                                            <tr
                                                                key={idx}
                                                                className="text-center border-b"
                                                            >
                                                                <td className="px-4 py-2">
                                                                    {formatTime(
                                                                        programacion.HoraPartido
                                                                    )}
                                                                </td>
                                                                <td className="flex items-center justify-start px-4 py-2 min-h-[2rem]">
                                                                    <img
                                                                        src={`${programacion.escudoEquipoLocal}`}
                                                                        onError={(
                                                                            e
                                                                        ) => {
                                                                            e.target.onerror =
                                                                                null;
                                                                            e.target.src =
                                                                                "/escudo.svg";
                                                                            e.target.classList.add(
                                                                                "grayscale",
                                                                                "contrast-50"
                                                                            );
                                                                        }}
                                                                        alt={
                                                                            programacion.nombreEquipoLocal
                                                                        }
                                                                        className="w-8 h-8 mr-2"
                                                                    />
                                                                    <span className="truncate">
                                                                        {
                                                                            programacion.nombreEquipoLocal
                                                                        }
                                                                    </span>
                                                                </td>
                                                                <td className="px-4 py-2 font-bold">
                                                                    {
                                                                        programacion.GolesLocal
                                                                    }{" "}
                                                                    -{" "}
                                                                    {
                                                                        programacion.GolesVisitante
                                                                    }
                                                                </td>
                                                                <td className="flex items-center justify-start px-4 py-2 min-h-[2rem]">
                                                                    <img
                                                                        src={`${programacion.escudoEquipoVisitante}`}
                                                                        onError={(
                                                                            e
                                                                        ) => {
                                                                            e.target.onerror =
                                                                                null;
                                                                            e.target.src =
                                                                                "/escudo.svg";
                                                                            e.target.classList.add(
                                                                                "grayscale",
                                                                                "contrast-50"
                                                                            );
                                                                        }}
                                                                        alt={
                                                                            programacion.nombreEquipoVisitante
                                                                        }
                                                                        className="w-8 h-8 mr-2 "
                                                                    />
                                                                    <span className="truncate">
                                                                        {
                                                                            programacion.nombreEquipoVisitante
                                                                        }
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        )
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )
                            )}

                            {groupedByFase[fase].imagenes.length > 0 && (
                                <div className="mt-6">
                                    <Gallery
                                        gallery={groupedByFase[fase].imagenes}
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                    </div>
                </main>
                <Footer />
            </div>
            <style>{`
                /* Estilos específicos para impresión/PDF */
                @media print {
                    /* Reducir ligeramente el tamaño de fuente para que el contenido quepa mejor */
                    body, .container, .pdf-matches, #pdf-matches { font-size: 10pt; }
                    /* Evitar que tablas se fragmenten dentro de una página cuando sea posible */
                    table { page-break-inside: avoid; break-inside: avoid; }
                    thead { display: table-header-group; }
                    tfoot { display: table-footer-group; }
                    /* Forzar ajuste de texto y evitar truncado */
                    td, th { word-wrap: break-word; white-space: normal; }
                    /* Reducir paddings en tablas solo para impresión */
                    table td, table th { padding: 6px 8px; }
                    /* Hacer que imágenes se ajusten al ancho de la página sin salirse */
                    img { max-width: 100% !important; height: auto !important; }
                }
                /* Media query para pantalla: mantener estilos existentes */
                @media screen {
                    /* nada adicional aquí */
                }
            `}</style>
        </>
    );
}
