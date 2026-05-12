import { useRef, useState } from "react";
import { useForm, Link } from "@inertiajs/react";
import { Head } from "@inertiajs/react";
import Swal from "sweetalert2";
import DataTable from "react-data-table-component";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import FormField from "@/Components/FormField";
import SelectField from "@/Components/SelectField";
import Modal from "@/Components/Modal";
import PrimaryButton from "@/Components/PrimaryButton";
import ImgField from "@/Components/ImgField";
import BackButton from "@/Components/BackButton";
import WarningButton from "@/Components/WarningButton";
import Footer from "@/Components/DashBoard/Footer";
import GuardarButton from "@/Components/GuardarButton";
import CancelarButton from "@/Components/CancelarButton";

export default function Index({
    auth,
    equipo_id,
    jugadores,
    equipo,
    userRole,
}) {
    const [modal, setModal] = useState(false);
    const [title, setTitle] = useState("");
    const [operation, setOperation] = useState(1);
    const [filterText, setFilterText] = useState("");
    const [disclaimerChecked, setDisclaimerChecked] = useState(false);

    const numeroIdentificacionInput = useRef();
    const nombreCompletoInput = useRef();
    const fotoInput = useRef();
    const cuerpoTecnicoInput = useRef();

    const InitialValues = {
        id: "",
        numeroIdentificacion: "",
        nombreCompleto: "",
        foto: null,
        fk_equipo: equipo_id,
        cuerpoTecnico: "",
    };
    const paginationComponentOptions = {
        rowsPerPageText: "Registros por página",
        rangeSeparatorText: "de",
        selectAllRowsItem: true,
        selectAllRowsItemText: "Todos",
    };

    const {
        data,
        setData,
        errors,
        delete: destroy,
        post,
        processing,
    } = useForm(InitialValues);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleInputChangeMayus = (event) => {
        const { name, value } = event.target;
        setData((prevData) => ({
            ...prevData,
            [name]: value.toUpperCase(),
        }));
    };

    const handleFileChange = (e) => {
        setData("foto", e.target.files[0]);
    };

    const handleInputChangeFirst = (event) => {
        const { name, value } = event.target;
        const valueWithCapitalLetters = value
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
        setData((prevData) => ({
            ...prevData,
            [name]: valueWithCapitalLetters,
        }));
    };

    const openModal = (
        op,
        id,
        numeroIdentificacion,
        nombreCompleto,
        foto,
        fk_equipo,
        cuerpoTecnico
    ) => {
        setModal(true);
        setOperation(op);

        if (op === 1) {
            setTitle("Nuevo Miembro del Equipo");
            setData(InitialValues);
        } else {
            setTitle("Editar Miembro del Equipo");
            setData({
                id: id,
                numeroIdentificacion: numeroIdentificacion,
                nombreCompleto: nombreCompleto,
                foto: foto,
                fk_equipo: fk_equipo,
                cuerpoTecnico: cuerpoTecnico,
            });
        }
    };

    const closeModal = () => {
        setModal(false);
    };

    const save = (e) => {
        e.preventDefault();
        if (disclaimerChecked) {
            if (operation === 1) {
                post(
                    userRole === "admin"
                        ? route("jugadoresAdmin.store")
                        : route("jugadores.store"),
                    {
                        preserveScroll: true,
                        onSuccess: () => {
                            ok("El Miembro del Equipo ha sido creado");
                        },
                    }
                );
            } else {
                post(
                    userRole === "admin"
                        ? route("jugadoresAdmin.updatepost", data.id)
                        : route("jugadores.updatepost", data.id),
                    {
                        preserveScroll: true,
                        onSuccess: () => {
                            ok("El Miembro del Equipo ha sido actualizado");
                        },
                    }
                );
            }
        } else {
        }
    };

    const handleDisclaimerChange = (e) => {
        setDisclaimerChecked(e.target.checked);
    };

    const ok = (mensaje) => {
        closeModal();
        Swal.fire({ title: mensaje, icon: "success" });
    };

    const toggleJugador = (id, nombreJugador) => {
        Swal.fire({
            title: "Activar/Desactivar",
            text: `¿Está seguro cambiar el estado del Miembro del Equipo ${nombreJugador}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Si",
            cancelButtonText: "No",
        }).then((result) => {
            if (result.isConfirmed) {
                post(
                    userRole === "admin"
                        ? route("jugadoresAdmin.toggle", id)
                        : route("jugadores.toggle", id),
                    {
                        preserveScroll: true,
                        onSuccess: () => {
                            ok("El Miembro del Equipo ha sido actualizado");
                        },
                        onError: () => {
                            Swal.fire({
                                title: "Error",
                                text: "El Miembro del Equipo no ha sido actualizado",
                                icon: "error",
                            });
                        },
                    }
                );
            }
        });
    };

    /*     const eliminar = (id, nombreJugador) => {
        Swal.fire({
            title: "Eliminar Miembro del Equipo",
            text: `¿Está seguro de eliminar al Miembro del Equipo ${nombreJugador}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Si",
            cancelButtonText: "No",
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(route("jugadores.destroy", id), {
                    preserveScroll: true,
                    onSuccess: () => {
                        ok("El Miembro del Equipo ha sido eliminado");
                    },
                    onError: () => {
                        Swal.fire({
                            title: "Error",
                            text: "El Miembro del Equipo no ha sido eliminado",
                            icon: "error",
                        });
                    },
                });
            }
        });
    }; */

    const handlecuerpoTecnico = [
        { value: "", label: "Seleccione ...", disabled: true },
        { value: "Arquero", label: "Arquero" },
        { value: "D.L.", label: "Delegado o Director Logístico" },
        { value: "D.T.", label: "Director Técnico (Entrenador Principal)" },
        { value: "A.T.", label: "Asistente Técnico" },
        { value: "P.F.", label: "Preparador Físico" },
        { value: "P.S.", label: "Preparador Salud" },
        { value: "U.T.", label: "Utilero" },
        { value: "T.N.", label: "Tribuna" },
    ];

    const filteredJugadores = jugadores.filter(
        (jugador) =>
            jugador.nombreCompleto &&
            jugador.nombreCompleto
                .toLowerCase()
                .includes(filterText.toLowerCase())
    );

    const columns = [
        { name: "N°", selector: (row, index) => index + 1, sortable: true },
        {
            name: "EDITAR",
            cell: (row) => (
                <button
                    className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200   focus:ring-4 focus:outline-none focus:ring-red-100 mt-2"
                    onClick={() =>
                        openModal(
                            2,
                            row.id,
                            row.numeroIdentificacion,
                            row.nombreCompleto,
                            row.foto,
                            row.fk_equipo,
                            row.cuerpoTecnico
                        )
                    }
                >
                    <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white  rounded-md group-hover:bg-opacity-0">
                        <i className="fa-solid fa-edit"></i>
                    </span>
                </button>
            ),
        },
        {
            name: "ESTADO",
            cell: (row) => (
                <button
                    onClick={() => toggleJugador(row.id, row.nombreCompleto)}
                    disabled={userRole === "equipo"}
                    className={`flex items-center justify-center w-20 h-10 space-x-1 px-2 py-1 rounded-lg text-white text-sm font-medium transition duration-300 ease-in-out ${
                        row.estado === 1
                            ? "bg-green-500 hover:bg-green-600"
                            : "bg-red-500 hover:bg-red-600"
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    <i className="fa-solid fa-eye"></i>
                    <span className="ml-1">
                        {row.estado === 1 ? "Hab." : "Des."}
                    </span>
                </button>
            ),
        },
        {
            name: "NOMBRES Y APELLIDOS",
            selector: (row) => row.nombreCompleto,
            sortable: true,
            wrap: true,
        },
        {
            name: "FOTO",
            cell: (row) => (
                <img
                    src={`/storage/${row.foto}`}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/soccer-player.svg";
                        if (e.target.src.endsWith(".svg")) {
                            e.target.style.filter = "brightness(0.5)";
                        }
                    }}
                    alt="Foto"
                    width="40"
                    height="40"
                />
            ),
        },
        {
            name: "N° Identificación",
            selector: (row) => row.numeroIdentificacion,
            sortable: true,
        },
        {
            name: "Cuerpo Técnico",
            selector: (row) => row.cuerpoTecnico,
            sortable: true,
        },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    <i className="mr-2 fa-solid fa-users"></i>
                    Miembros del Equipo
                </h2>
            }
        >
            <Head title="⚽ Miembros del Equipo 👦👧" />
            <div className="flex flex-col min-h-screen">
                <main className="container flex-grow px-4 py-8 mx-auto ">
                    <div className="py-6">
                        <div className="container p-6 mx-auto overflow-x-auto bg-white rounded-lg shadow-md">
                            <div className="flex justify-end mt-1 mb-4 space-x-2 sm:space-x-4">
                                <PrimaryButton
                                    className="px-2 py-1 mb-2 text-xs me-2 sm:text-sm sm:px-4 sm:py-2"
                                    onClick={() => openModal(1)}
                                >
                                    <i className="fa-solid fa-plus-circle"></i>
                                    {""}Agregar {""}
                                    <span className="hidden ml-1 sm:inline">
                                        Miembro del Equipo
                                    </span>
                                </PrimaryButton>
                                <PrimaryButton className="px-2 py-1 mb-2 text-xs me-2 sm:text-sm sm:px-4 sm:py-2">
                                    <a
                                        href={route("jugadores.pdf", {
                                            equipo_id,
                                        })}
                                        target="_blank"
                                        download
                                    >
                                        <i className=" fa-solid fa-file-pdf"></i>
                                        <span className="hidden ml-1 sm:inline">
                                            Descargar{" "}
                                        </span>
                                        PDF
                                    </a>
                                </PrimaryButton>
                                <BackButton to={route("equipos.index")} />
                            </div>

                            <div className="mb-4">
                                <input
                                    type="text"
                                    placeholder="Buscar por nombre del Miembro del Equipo"
                                    className="w-full px-4 py-2 border rounded-lg"
                                    value={filterText}
                                    onChange={(e) =>
                                        setFilterText(e.target.value)
                                    }
                                />
                            </div>

                            <div className="mt-2 text-left">
                                <span className="italic font-bold">
                                    NOMBRE EQUIPO:{" "}
                                </span>
                                <span>{equipo}</span>
                            </div>

                            <DataTable
                                title="Listado de Miembro del Equipo"
                                columns={columns}
                                data={filteredJugadores}
                                pagination
                                paginationComponentOptions={
                                    paginationComponentOptions
                                }
                                highlightOnHover
                                responsive
                                striped
                                fixedHeader
                                noDataComponent={
                                    <div>
                                        No hay Miembro del Equipo Registrados
                                    </div>
                                }
                            />
                        </div>
                    </div>

                    <Modal show={modal} close={closeModal}>
                        <h2 className="p-4 text-2xl font-semibold text-white bg-gray-800 border-b border-gray-300 rounded-t-md">
                            {title}
                        </h2>
                        <form
                            onSubmit={save}
                            className="grid grid-cols-2 gap-4 p-6"
                            encType="multipart/form-data"
                        >
                            <FormField
                                htmlFor="nombreCompleto"
                                label={
                                    <>
                                        <span>Nombres y Apellidos</span>
                                        <span className="text-red-500">*</span>
                                    </>
                                }
                                id="nombreCompleto"
                                type="text"
                                name="nombreCompleto"
                                value={data.nombreCompleto}
                                onChange={handleInputChangeMayus}
                                errorMessage={errors.nombreCompleto}
                                ref={nombreCompletoInput}
                            />

                            <SelectField
                                htmlFor="cuerpoTecnico"
                                label={
                                    <>
                                        <span>
                                            Cuerpo técnico / Arquero
                                        </span>
                                    </>
                                }
                                id="cuerpoTecnico"
                                name="cuerpoTecnico"
                                value={data.cuerpoTecnico}
                                options={handlecuerpoTecnico}
                                onChange={handleInputChange}
                                errorMessage={errors.cuerpoTecnico}
                                ref={cuerpoTecnicoInput}
                            />

                            <FormField
                                htmlFor="numeroIdentificacion"
                                label={
                                    <>
                                        <span>N° Identificación</span>
                                        <span className="text-red-500">*</span>
                                    </>
                                }
                                id="numeroIdentificacion"
                                type="number"
                                name="numeroIdentificacion"
                                value={data.numeroIdentificacion}
                                onChange={handleInputChange}
                                errorMessage={errors.numeroIdentificacion}
                                ref={numeroIdentificacionInput}
                            />

                            <ImgField
                                htmlFor="foto"
                                label={
                                    <>
                                        <span>Foto</span>
                                        <span className="text-red-500">*</span>
                                    </>
                                }
                                id="foto"
                                name="foto"
                                ref={fotoInput}
                                onChange={handleFileChange}
                                value={data.foto}
                                errorMessage={errors.foto}
                                imageUrl={data.foto}
                            />

                            <div className="flex items-center col-span-2">
                                <input
                                    type="checkbox"
                                    id="disclaimer"
                                    name="disclaimer"
                                    onChange={handleDisclaimerChange}
                                    checked={disclaimerChecked}
                                />
                                <label
                                    htmlFor="disclaimer"
                                    className="ml-2 text-sm"
                                >
                                    <span className="text-red-500">*</span>
                                    Acepto la exoneración de responsabilidades .
                                    <a
                                        href="https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 hover:underline"
                                    >
                                        Ley 1581 de 2012 de Protección de Datos
                                        Personales
                                    </a>
                                    . Al aceptar, reconozco que autorizo a
                                    Alianza Sureña Grupo Empresarial para
                                    utilizar los datos personales de los Miembro
                                    del Equipo exclusivamente para la gestión y
                                    organización de torneos de fútbol.
                                </label>
                            </div>

                            <div className="flex justify-between col-span-2 mt-1">
                                <GuardarButton
                                    processing={processing.toString()}
                                    className="px-4 py-2 mt-2"
                                    disabled={!disclaimerChecked}
                                >
                                    Guardar
                                </GuardarButton>
                                <CancelarButton
                                    onClick={closeModal}
                                    className="px-4 py-2 mt-2"
                                >
                                    Cancelar
                                </CancelarButton>
                            </div>
                        </form>
                    </Modal>
                </main>
            </div>
        </AuthenticatedLayout>
    );
}
