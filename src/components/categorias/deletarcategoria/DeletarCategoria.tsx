import { Check, X } from "@phosphor-icons/react"
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { deletar, listar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";

function DeletarCategoria() {

    const navigate = useNavigate()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await listar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            alert('Categoria não encontrada!')
            console.error(error)
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function deletarCategoria() {
        setIsLoading(true)

        try {
            await deletar(`/categorias/${id}`)

            alert('Categoria apagada com sucesso!')

        } catch (error) {
            alert('Erro ao apagar Categoria!')
            console.error(error)
        }

        setIsLoading(false)
        retornar()
    }

    function retornar() {
        navigate("/categorias")
    }

    return (
        <div className="w-full min-h-[70vh] px-4 pt-6 mx-auto bg-slate-100 flex justify-center">
            <div className="w-md flex flex-col  overflow-hidden justify-start">
                <h1 className="py-4 text-3xl font-semibold text-center text-slate-800 md:text-4xl">
                    Deletar Categoria
                </h1>

                <p className="mb-4 text-base font-medium text-center text-slate-700 md:text-lg">
                    Tem certeza que deseja deletar a categoria abaixo?
                </p>

                <div className="flex flex-col overflow-hidden border rounded-2xl border-slate-200 shadow-sm">
                    <header className="py-3 px-6 bg-blue-300 text-slate-800 font-semibold text-2xl">
                        Categoria
                    </header>

                    <p className="p-4 text-xl text-slate-800 bg-white md:p-8 md:text-3xl">
                        {categoria.nome}
                    </p>

                    <div className="flex flex-row">
                        <button className="w-full bg-red-400 hover:bg-red-500 text-white py-2 flex items-center justify-center transition"
                            onClick={retornar}
                        >
                            <X
                                width={40}
                                color="#ffffff"
                                weight="bold"
                            />
                        </button>

                        <button className="w-full bg-blue-400 hover:bg-blue-600 text-white py-2 flex items-center justify-center transition"
                            onClick={deletarCategoria}
                        >
                            {isLoading ?
                                <ClipLoader
                                    color="#ffffff"
                                    size={24}
                                /> :
                                <span>
                                    <Check
                                        width={40}
                                        color="#ffffff"
                                        weight="bold"
                                    />
                                </span>

                            }

                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DeletarCategoria
