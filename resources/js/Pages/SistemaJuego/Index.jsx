import { useRef, useState } from "react";
import { useForm } from "@inertiajs/react";
import { Head } from "@inertiajs/react";
import Swal from "sweetalert2";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DangerButton from "@/Components/DangerButton";
import FormField from "@/Components/FormField";
import Modal from "@/Components/Modal";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";
import WarningButton from "@/Components/WarningButton";
import Footer from "@/Components/DashBoard/Footer";
import BackButton from "@/Components/BackButton";
import CancelarButton from "@/Components/CancelarButton";
import GuardarButton from "@/Components/GuardarButton";

export default function Index({ auth, sistemaJuegos }) {
    const [modal, setModal] = useState(false);
    const [title, setTitle] = useState("");
    const [operation, setOperation] = useState(1);
    const nombreSistemaInput = useRef();
    const descripcionSistemaInput = useRef();
    const InitialValues = {
        nombreSistema: "",
        descripcionSistema: "",
    };
    const {
        data,
        setData,
        errors,
        delete: destroy,
        post,
        put,
        processing,
    } = useForm(InitialValues);
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setData((prevData) => ({ ...prevData, [name]: value }));
    };
    const handleModal = (op, id, nombreSistema, descripcionSistema) => {
        setModal(true);
        setOperation(op);
        if (op === 1) {
            setTitle("Nuevo Sistema de Juego");
            setData(InitialValues);
        } else {
            setTitle("Editar Sistema de Juego");
            setData({
                id: id,
                nombreSistema: nombreSistema,
                descripcionSistema: descripcionSistema,
            });
        }
    };
    const closeModal = () => {
        setModal(false);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (operation === 1) {
            post(route("sistemaJuego.store"), {
                preserveScroll: true,
                onSuccess: () => {
                    ok("Sistema de juego creado correctamente");
                },
            });
        } else {
            post(route("sistemaJuego.updatepost", data.id), {
                preserveScroll: true,
                onSuccess: () => {
                    ok("Sistema de juego actualizado correctamente");
                },
            });
        }
    };
    const ok = (message) => {
        closeModal();
        Swal.fire({
            title: "Correcto",
            text: message,
            icon: "success",
            confirmButtonText: "Aceptar",
        });
    };
    const handleDelete = (id, nombreSistema) => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: `Eliminarás el sistema de juego ${nombreSistema}`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(route("sistemaJuego.destroy", id));
            }
        });
    };
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    <i className="mr-2 fa-solid fa-gamepad"></i>
                    Sistema de Juego
                </h2>
            }
        >
            <Head title="Sistemas de Juego" />
            <div className="flex flex-col min-h-screen">
                <main className="container flex-grow px-4 py-8 mx-auto">
                    <div className="container min-h-screen p-6 mx-auto mt-1 bg-white">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-semibold">
                                Lista sistemas de juego
                            </h3>
                            <div className="flex justify-end mt-1 mb-4 space-x-2 sm:space-x-4">
                                <PrimaryButton onClick={() => handleModal(1)}>
                                    <i className="fa-solid fa-plus-circle"></i>
                                    Agregar
                                </PrimaryButton>
                                <BackButton to={route("dashboard")} />
                            </div>
                        </div>
                        <div className="grid py-6 overflow-x-auto bg-white v-screen place-items-center">
                            <table className="border-gray-400 table-auto">
                                <thead>
                                    <tr>
                                        <th className="px-4 py-2">Nombre</th>
                                        <th className="px-4 py-2">
                                            Descripción
                                        </th>
                                        <th className="px-4 py-2"></th>
                                        <th className="px-4 py-2"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sistemaJuegos.length > 0 ? (
                                        sistemaJuegos.map((sistemaJuego) => (
                                            <tr key={sistemaJuego.id}>
                                                <td className="px-4 py-2 border">
                                                    {sistemaJuego.nombreSistema}
                                                </td>
                                                <td className="px-4 py-2 border">
                                                    {
                                                        sistemaJuego.descripcionSistema
                                                    }
                                                </td>
                                                <td className="px-4 py-2 border">
                                                    <button
                                                        className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200   focus:ring-4 focus:outline-none focus:ring-red-100"
                                                        onClick={() =>
                                                            handleModal(
                                                                2,
                                                                sistemaJuego.id,
                                                                sistemaJuego.nombreSistema,
                                                                sistemaJuego.descripcionSistema
                                                            )
                                                        }
                                                    >
                                                        <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white  rounded-md group-hover:bg-opacity-0">
                                                            <i className="fa-solid fa-edit"></i>
                                                        </span>
                                                    </button>
                                                </td>
                                                <td className="px-4 py-2 border">
                                                    <button
                                                        className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-pink-500 to-orange-400 group-hover:from-pink-500 group-hover:to-orange-400 hover:text-white focus:ring-4 focus:outline-none focus:ring-pink-200"
                                                        onClick={() =>
                                                            handleDelete(
                                                                sistemaJuego.id,
                                                                sistemaJuego.nombreSistema
                                                            )
                                                        }
                                                    >
                                                        <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white rounded-md group-hover:bg-opacity-0">
                                                            <i className="fa-solid fa-trash"></i>
                                                        </span>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-4 py-2 border"
                                            >
                                                No hay sistemas de juego
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <Modal show={modal} Close={closeModal}>
                        <h2 className="p-4 text-2xl font-semibold text-white bg-gray-800 border-b border-gray-300 rounded-t-md">
                            {title}
                        </h2>
                        <form onSubmit={handleSubmit} className="p-6">
                            <FormField
                                htmlFor="nombreSistema"
                                label="Nombre"
                                id="nombreSistema"
                                type="text"
                                name="nombreSistema"
                                ref={nombreSistemaInput}
                                value={data.nombreSistema}
                                onChange={handleInputChange}
                                error={errors.nombreSistema}
                            />
                            <FormField
                                htmlFor="descripcionSistema"
                                label="Descripción"
                                id="descripcionSistema"
                                type="text"
                                name="descripcionSistema"
                                ref={descripcionSistemaInput}
                                value={data.descripcionSistema}
                                onChange={handleInputChange}
                                error={errors.descripcionSistema}
                            />
                            <div className="flex justify-between mt-4">
                                <GuardarButton
                                    processing={processing.toString()}
                                    className="px-4 py-2 mt-2"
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
