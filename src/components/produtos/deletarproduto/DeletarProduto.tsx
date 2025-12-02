import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import type Produto from "../../../models/Produto"
import { deletar, listar } from "../../../services/Service"
import { ClipLoader } from "react-spinners"

function DeletarProduto() {

    const navigate = useNavigate()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [produto, setProduto] = useState<Produto>({} as Produto)

    const { id } = useParams<{ id: string }>()

    async function buscarPorId(id: string) {
        try {
            await listar(`/produtos/${id}`, setProduto)
        } catch (error: any) {
            alert('Produto não encontrado')
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    function retornar() {
        navigate("/produtos");
    }

    async function deletarProduto() {
        setIsLoading(true);

        try {
            await deletar(`/produtos/${id}`);
            alert("Produto deletado com sucesso!");
        } catch (error) {
            console.error("Erro ao deletar Produto:", error);
            alert("Erro ao deletar Produto!");
        }

        setIsLoading(false);
        retornar();
    }

    return (
        <div className="container w-full min-h-[70vh] px-4 pt-6 mx-auto bg-slate-100 flex justify-center">
            <div className="w-md flex flex-col  overflow-hidden justify-start">
                <h1 className="py-4 text-3xl font-semibold text-center text-slate-800 md:text-4xl">
                    Deletar Produto
                </h1>

                <p className="mb-4 text-base font-medium text-center text-slate-700 md:text-lg">
                    Tem certeza que deseja deletar o produto abaixo?
                </p>

                <div className="flex flex-col overflow-hidden border rounded-2xl border-slate-200 shadow-sm">
                    <header className="py-3 px-6 bg-blue-100 text-slate-800 font-semibold text-2xl">
                        Produto
                    </header>

                    <p className="p-4 text-xl text-slate-800 bg-white md:p-8 md:text-3xl">
                        {produto.nome}
                    </p>

                    <div className="flex flex-row">
                        <button className="w-full bg-red-400 hover:bg-red-500 text-white py-2 flex items-center justify-center transition"
                            onClick={retornar}
                        >
                            Não
                        </button>

                        <button className="w-full bg-blue-500 hover:bg-cyan-600 text-white py-2 flex items-center justify-center transition"
                            onClick={deletarProduto}
                        >
                            {isLoading ?
                                <ClipLoader
                                    color="#ffffff"
                                    size={24}
                                /> :
                                <span>Sim</span>
                            }
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DeletarProduto
