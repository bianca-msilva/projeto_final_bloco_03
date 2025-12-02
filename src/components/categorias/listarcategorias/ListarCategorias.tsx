import { useEffect, useState } from "react";
import CardCategorias from "../cardcategorias/CardCategorias"
import type Categoria from "../../../models/Categoria";
import { listar } from "../../../services/Service";
import { SyncLoader } from "react-spinners";

function ListarCategorias() {

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    useEffect(() => {
        buscarCategorias();
    }, []);

    async function buscarCategorias() {
        try {
            setIsLoading(true);
            await listar("/categorias", setCategorias);
        } catch (error) {
            console.error("Erro ao buscar categorias:", error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>

            {isLoading && (
                <div className="flex justify-center items-center w-full min-h-[70vh] bg-slate-100">
                    <SyncLoader
                        color="#312e81"
                        size={32}
                    />
                </div>
            )}

            <div className="flex justify-center w-full bg-slate-100 min-h-[70vh] overflow-x-hidden">
                <div className="box-border w-full px-4 py-4 mt-8 max-w-8xl sm:px-6 md:px-8 lg:px-12 md:py-6">

                    {!isLoading && categorias.length === 0 && (
                        <span className="text-3xl text-center my-8 inline-block w-full">
                            Nenhuma Categoria foi encontrada!
                        </span>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 md:gap-6">
                        {categorias.map((categoria) => (
                            <CardCategorias key={categoria.id} categoria={categoria} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default ListarCategorias
