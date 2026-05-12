import React, { useRef, useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import { Link } from "@inertiajs/react";

const TournamentSchedule = ({ programaciones_faces }) => {
    const carouselRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [cardWidth, setCardWidth] = useState(0);
    const [visibleCards, setVisibleCards] = useState(0);

    useEffect(() => {
        const handleResize = () => {
            if (carouselRef.current) {
                const firstCard = carouselRef.current.querySelector(".card");
                if (firstCard) {
                    const cardWidth = firstCard.offsetWidth;
                    setCardWidth(cardWidth);

                    const visibleCards = Math.floor(
                        carouselRef.current.offsetWidth / cardWidth
                    );
                    setVisibleCards(visibleCards);
                }
                carouselRef.current.scrollLeft = 0;
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleMouseDown = (e) => {
        if (carouselRef.current) {
            setIsDragging(true);
            setStartX(e.pageX - carouselRef.current.offsetLeft);
            setScrollLeft(carouselRef.current.scrollLeft);
        }
    };

    const handleMouseLeaveOrUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e) => {
        if (!isDragging || !carouselRef.current) return;
        e.preventDefault();
        const x = e.pageX || e.touches[0].pageX;
        const walk = (x - startX) * 2; //scroll-fast
        carouselRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleTouchMove = (e) => {
        handleMouseMove(e);
    };

    const handlers = useSwipeable({
        onSwipedLeft: () => {
            if (carouselRef.current) {
                carouselRef.current.scrollBy({
                    left: cardWidth * visibleCards,
                    behavior: "smooth",
                });
            }
        },
        onSwipedRight: () => {
            if (carouselRef.current) {
                carouselRef.current.scrollBy({
                    left: -cardWidth * visibleCards,
                    behavior: "smooth",
                });
            }
        },
        preventDefaultTouchmoveEvent: true,
        trackMouse: true,
    });

    const formatFullDate = (dateString) => {
        const date = new Date(dateString);
        const daysOfWeek = [
            "Domingo",
            "Lunes",
            "Martes",
            "Miércoles",
            "Jueves",
            "Viernes",
            "Sábado",
        ];
        const months = [
            "Enero",
            "Febrero",
            "Marzo",
            "Abril",
            "Mayo",
            "Junio",
            "Julio",
            "Agosto",
            "Septiembre",
            "Octubre",
            "Noviembre",
            "Diciembre",
        ];

        const dayOfWeek = daysOfWeek[date.getUTCDay()];
        const day = date.getUTCDate();
        const month = months[date.getUTCMonth()];
        const year = date.getUTCFullYear();

        return `${dayOfWeek} ${day} ${month} de ${year}`;
    };

    const formatCardDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getUTCDate();
        const months = [
            "Ene",
            "Feb",
            "Mar",
            "Abr",
            "May",
            "Jun",
            "Jul",
            "Ago",
            "Sep",
            "Oct",
            "Nov",
            "Dic",
        ];
        const month = months[date.getUTCMonth()];

        return `${day} ${month}`;
    };

    const groupedMatches = programaciones_faces.reduce((acc, match) => {
        const key = `${match.nombreFase}-${match.FechaPartido}`;
        if (!acc[key]) {
            acc[key] = {
                fase: match.nombreFase,
                fecha: match.FechaPartido,
                matches: [],
            };
        }
        acc[key].matches.push(match);
        return acc;
    }, {});

    const matchesArray = Object.values(groupedMatches);

    const simplifyName = (name) => {
        return name
            .replace("Fútbol Club", "FC")
            .replace("Club Deportivo", "CD")
            .replace("Unión Deportiva", "UD")
            .replace("Unión", "U.")
            .replace("Deportivo", "Dep.")
            .replace("Universidad", "U.")
            .replace("Atlético", "Atl.")
            .replace("Unidad Deportiva del", "UP");
    };

    const truncateName = (name, maxLength = 12) => {
        return name.length > maxLength
            ? `${name.substring(0, maxLength)}...`
            : name;
    };

    const getTeamDisplayName = (name) => {
        return truncateName(simplifyName(name));
    };

    return (
        <div className="flex items-center justify-center text-white mt-28 bg-gradient-to-b from-gray-800 to-gray-900">
    <div
        className="relative w-full p-4 overflow-hidden max-w-screen-2xl"
        style={{ userSelect: "none" }}
        ref={carouselRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeaveOrUp}
        onMouseUp={handleMouseLeaveOrUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseLeaveOrUp}
        onTouchMove={handleTouchMove}
        {...handlers}
    >
        <div
            className="flex space-x-4 overflow-x-auto transition-transform duration-300 ease-in-out custom-scrollbar md:transition-none md:duration-0 md:ease-in-out"
            style={{ scrollBehavior: "smooth" }}
        >
            {matchesArray.map((group, indexGroup) => (
                <div
                    key={indexGroup}
                    className="flex flex-col flex-none w-auto px-2"
                >
                    <h2 className="mt-2 mb-2 text-xl font-semibold text-green-400 whitespace-nowrap">
                        {group.fase} - {formatFullDate(group.fecha)}
                    </h2>
                    <div className="flex space-x-2">
                        {group.matches.map((match, idx) => (
                            <div
                                key={idx}
                                className="relative flex-none w-auto h-auto p-2 card"
                            >
                                <div className="flex flex-col justify-between h-full p-3 border-l-4 rounded-lg shadow-lg bg-gradient-to-br from-gray-800 to-gray-700 border-neon-blue backdrop-blur-md">
                                    <div className="absolute top-0 right-0 flex flex-col items-end justify-center h-auto p-1 bg-green-700 rounded-bl-lg">
                                        <p className="m-0 text-sm font-medium text-white capitalize">
                                            {formatCardDate(
                                                match.FechaPartido
                                            )}
                                        </p>
                                        <p className="m-0 text-sm font-medium text-white capitalize">
                                            {new Date(
                                                `1970-01-01T${match.HoraPartido}`
                                            ).toLocaleString("es-ES", {
                                                hour: "numeric",
                                                minute: "numeric",
                                                hour12: true,
                                                timeZone:
                                                    "America/Bogota",
                                            })}
                                        </p>
                                    </div>

                                    <div className="flex-grow">
                                        <div className="flex items-center mb-2 min-h-[3rem]">
                                            <a
                                                href={`${match.geolocalizacion}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center text-green-400 capitalize transition-transform duration-300 transform hover:scale-110 hover:text-green-500 md:transition-none md:transform-none"
                                            >
                                                <span
                                                    role="img"
                                                    aria-label="geolocalización"
                                                    className="mr-1 text-red-600"
                                                >
                                                    <i className="fa-solid fa-location-dot"></i>
                                                </span>
                                                <p className="text-sm text-gray-300">
                                                    {match.nomLugar}
                                                </p>
                                            </a>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            {/* Equipo local */}
                                            <div className="flex flex-col items-center justify-center w-1/3 mx-5">
                                                <Link
                                                    href={`/Equipo/${match.idEquipoLocal}`}
                                                    className="flex flex-col items-center capitalize transition-transform duration-300 transform text-neon-blue hover:scale-110 hover:text-green-500 md:transition-none md:transform-none"
                                                >
                                                    <div className="flex flex-row justify-between w-full">
                                                        {/* Columna 1: Escudo y Nombre */}
                                                        <div className="flex flex-col items-center w-1/2">
                                                            <img
                                                                src={`${match.escudoEquipoLocal}`}
                                                                onError={(
                                                                    e
                                                                ) => {
                                                                    e.target.onerror =
                                                                        null;
                                                                    e.target.src =
                                                                        "/escudo.svg";
                                                                }}
                                                                alt={
                                                                    match.nombreEquipoLocal
                                                                }
                                                                className="w-10 h-10 mb-1 rounded-full shadow-md"
                                                            />
                                                            <p className="text-sm font-medium text-center text-gray-200 capitalize truncate">
                                                                {match.nombreEquipoLocal
                                                                    ? getTeamDisplayName(
                                                                          match.nombreEquipoLocal
                                                                      )
                                                                    : `Posición: ${match.posicion_local}`}
                                                            </p>
                                                        </div>

                                                        {/* Columna 2: Tarjetas Amarillas y Rojas */}
                                                        <div className="flex flex-col items-center w-1/2">
                                                            {match.TarjetasAmarillasLocal >
                                                            0 ? (
                                                                <span className="text-yellow-400">
                                                                    <i className="mr-1 fas fa-square"></i>
                                                                    {
                                                                        match.TarjetasAmarillasLocal
                                                                    }
                                                                </span>
                                                            ) : (
                                                                <span className="text-transparent">
                                                                    <i className="mr-1 fas fa-square"></i>
                                                                    0
                                                                </span>
                                                            )}
                                                            {match.TarjetasRojasLocal >
                                                            0 ? (
                                                                <span className="ml-1 text-red-400">
                                                                    <i className="mr-1 fas fa-square"></i>
                                                                    {
                                                                        match.TarjetasRojasLocal
                                                                    }
                                                                </span>
                                                            ) : (
                                                                <span className="ml-1 text-transparent">
                                                                    <i className="mr-1 fas fa-square"></i>
                                                                    0
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>

                                            {/* Marcador y "Ver más" */}
                                            <div className="flex flex-col items-center justify-center w-1/3">
                                                <div className="w-1*">
                                                    <Link
                                                        href={`/resultados?partido=${match.partido}&torneo=${match.torneo}`}
                                                        className="flex flex-col items-center capitalize transition-transform duration-300 transform text-neon-blue hover:scale-110 hover:text-green-500 md:transition-none md:transform-none"
                                                    >
                                                        <p className="px-2 py-1 text-lg font-semibold text-center text-white capitalize bg-gray-900 bg-opacity-75 rounded-md">
                                                            {
                                                                match.GolesLocal
                                                            }{" "}
                                                            -{" "}
                                                            {
                                                                match.GolesVisitante
                                                            }
                                                            <span className="block mt-1 text-sm text-gray-300">
                                                                Ver más
                                                            </span>
                                                        </p>
                                                    </Link>
                                                </div>
                                            </div>

                                            {/* Equipo visitante */}
                                            <div className="flex flex-col items-center justify-center w-1/3 mx-5">
                                                <Link
                                                    href={`/Equipo/${match.idEquipoVisitante}`}
                                                    className="flex flex-col items-center capitalize transition-transform duration-300 transform text-neon-blue hover:scale-110 hover:text-green-500 md:transition-none md:transform-none"
                                                >
                                                    <div className="flex flex-row justify-between w-full">
                                                        {/* Columna 2: Tarjetas Amarillas y Rojas */}
                                                        <div className="flex flex-col items-center w-1/2">
                                                            {match.TarjetasAmarillasVisitante >
                                                            0 ? (
                                                                <span className="text-yellow-400">
                                                                    {
                                                                        match.TarjetasAmarillasVisitante
                                                                    }
                                                                    <i className="ml-1 fas fa-square"></i>
                                                                </span>
                                                            ) : (
                                                                <span className="text-transparent">
                                                                    0
                                                                    <i className="ml-1 fas fa-square"></i>
                                                                </span>
                                                            )}
                                                            {match.TarjetasRojasVisitante >
                                                            0 ? (
                                                                <span className="ml-1 text-red-400">
                                                                    {
                                                                        match.TarjetasRojasVisitante
                                                                    }
                                                                    <i className="ml-1 fas fa-square"></i>
                                                                </span>
                                                            ) : (
                                                                <span className="ml-1 text-transparent">
                                                                    0
                                                                    <i className="ml-1 fas fa-square"></i>
                                                                </span>
                                                            )}
                                                        </div>

                                                        {/* Columna 1: Escudo y Nombre */}
                                                        <div className="flex flex-col items-center w-1/2">
                                                            <img
                                                                src={`${match.escudoEquipoVisitante}`}
                                                                onError={(
                                                                    e
                                                                ) => {
                                                                    e.target.onerror =
                                                                        null;
                                                                    e.target.src =
                                                                        "/escudo.svg";
                                                                }}
                                                                alt={
                                                                    match.nombreEquipoVisitante
                                                                }
                                                                className="w-10 h-10 mb-1 rounded-full shadow-md"
                                                            />
                                                            <p className="text-sm font-medium text-center text-gray-200 capitalize truncate">
                                                                {match.nombreEquipoVisitante
                                                                    ? getTeamDisplayName(
                                                                          match.nombreEquipoVisitante
                                                                      )
                                                                    : `Posición: ${match.posicion_visitante}`}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </div>

    {/* Estilizar scrollbar */}
    <style>{`
        .custom-scrollbar::-webkit-scrollbar {
            height: 20px; /* Aumenta la altura aquí */
        }

        .custom-scrollbar::-webkit-scrollbar-track {
            background: #2d3748; /* Tailwind's gray-700 */
            border-radius: 100px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #38a169; /* Tailwind's green-500 */
            border-radius: 100px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #2f855a; /* Tailwind's green-600 */
        }

        .carousel-grabbing {
            cursor: grabbing !important;
        }

        .carousel-grab {
            cursor: grab !important;
        }
    `}</style>
</div>

    );
};

export default TournamentSchedule;
