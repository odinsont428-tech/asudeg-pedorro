import { useRef, useState } from "react";
import { useForm } from "@inertiajs/react";
import Swal from "sweetalert2";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import DangerButton from "@/Components/DangerButton";
import FormField from "@/Components/FormField";
import SelectField from "@/Components/SelectField";
import Modal from "@/Components/Modal";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";
import Textarea2 from "@/Components/Textarea2";
import Footer from "@/Components/DashBoard/Footer";
import GuardarButton from "@/Components/GuardarButton";
import CancelarButton from "@/Components/CancelarButton";
import BackButton from "@/Components/BackButton";

export default function ResultadosPartidos({ auth, resultados, torneo }) {
    const [modal, setModal] = useState(false);
    const [title, setTitle] = useState("");
    const [operation, setOperation] = useState(1);

    const categoriaInput = useRef();
    const resultadoInput = useRef();

    const InitialValues = {
        categoria: "",
        resultado: "",
        fk_torneo: torneo[0].id,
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

    const handleModal = (op, id, categoria, resultado) => {
        setModal(true);
        setOperation(op);
        if (op === 1) {
            setTitle("Nuevo Resultado");
            setData(InitialValues);
        } else {
            setTitle("Editar Resultado");
            setData({
                id: id,
                categoria: categoria,
                resultado: resultado,
                fk_torneo: torneo[0].id,
            });
        }
    };

    const closeModal = () => {
        setModal(false);
    };

    const save = (e) => {
        e.preventDefault();
        if (operation === 1) {
            post(route("resultadosTorneo.store"), {
                preserveScroll: true,
                onSuccess: () => {
                    ok("Resultado creado correctamente");
                },
            });
        } else {
            put(route("resultadosTorneo.update", data.id), {
                preserveScroll: true,
                onSuccess: () => {
                    ok("Resultado actualizado correctamente");
                },
            });
        }
    };

    const ok = (message) => {
        closeModal();
        Swal.fire("¡Correcto!", message, "success");
    };

    const deleteResult = (id) => {
        Swal.fire({
            title: "¿Estás seguro?",
            text: "No podrás revertir esto",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(route("resultadosTorneo.destroy", id));
            }
        });
    };
    return (
        <AuthenticatedLayout user={auth.user}>
            <div className="flex flex-col min-h-screen">
                <main className="container flex-grow px-4 py-8 mx-auto">
                    <div className="grid bg-white v-screen place-items-center">
                        <div className="flex items-end justify-between mt-4 mb-4">
                            <div className="flex justify-end mt-1 mb-4 space-x-2 sm:space-x-4">
                                <PrimaryButton onClick={() => handleModal(1)}>
                                    <i className="mr-2 fa-solid fa-plus-circle"></i>
                                    Agregar Resultado
                                </PrimaryButton>
                                <BackButton to={route("torneo.index")} />
                            </div>
                        </div>
                    </div>

                    <div className="grid py-6 overflow-x-auto bg-white v-screen place-items-center">
                        <table className="border-gray-400 table-auto">
                            <thead>
                                <tr>
                                    <th className="px-4 py-2 border">
                                        Categoria
                                    </th>
                                    <th className="px-4 py-2 border">
                                        Resultado
                                    </th>
                                    <th className="px-4 py-2 border">Editar</th>
                                    <th className="px-4 py-2 border">
                                        Eliminar
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {resultados.length > 0 ? (
                                    resultados.map((resultado) => (
                                        <tr key={resultado.id}>
                                            <td className="px-4 py-2 border">
                                                {resultado.categoria}
                                            </td>
                                            <td className="px-4 py-2 border">
                                                {resultado.resultado}
                                            </td>
                                            <td className="px-4 py-2 border">
                                                <button
                                                    onClick={() =>
                                                        handleModal(
                                                            2,
                                                            resultado.id,
                                                            resultado.categoria,
                                                            resultado.resultado
                                                        )
                                                    }
                                                    className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-red-200 via-red-300 to-yellow-200 group-hover:from-red-200 group-hover:via-red-300 group-hover:to-yellow-200   focus:ring-4 focus:outline-none focus:ring-red-100"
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
                                                        deleteResult(
                                                            resultado.id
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
                                            colSpan="7"
                                            className="px-4 py-2 text-center border"
                                        >
                                            No hay resultados
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <Modal show={modal} onClose={closeModal}>
                        <h2 className="p-4 text-2xl font-semibold text-white bg-gray-800 border-b border-gray-300 rounded-t-md">
                            {title}
                        </h2>
                        <form onSubmit={save} className="p-6">
                            <FormField
                                htmlFor="categoria"                                
                                label={
                                    <>
                                        <span>Categoria</span>
                                        <span className="text-red-500">*</span>
                                    </>
                                }
                                id="categoria"
                                type="text"
                                name="categoria"
                                ref={categoriaInput}
                                placeholder="Nombre de la Categoria"
                                value={data.categoria}
                                onChange={handleInputChange}
                                errorMessage={errors.categoria}
                            />
                            <FormField
                                htmlFor="resultado"                                
                                label={
                                    <>
                                        <span>Resultado</span>
                                        <span className="text-red-500">*</span>
                                    </>
                                }
                                id="resultado"
                                type="text"
                                name="resultado"
                                ref={resultadoInput}
                                placeholder="Quien gano el premio"
                                value={data.resultado}
                                onChange={handleInputChange}
                                errorMessage={errors.resultado}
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
