// import ListarProdutos from "../../components/produtos/listarprodutos/ListarProdutos"
// import ModalProduto from "../../components/produtos/modalprodutos/ModalProduto"

import ListarProdutos from "../../components/produtos/listarprodutos/ListarProdutos"
import ModalProduto from "../../components/produtos/modalprodutos/ModalProdutos"


function Home() {
    return (
        <>
            <div className="bg-cyan-100 flex justify-center min-h-[70vh]">
                <div className="container grid grid-cols-1 sm:grid-cols-2 text-slate-800 w-full">

                    <div className="flex flex-col gap-4 items-center justify-center py-10">
                        <h2 className="text-3xl sm:text-5xl font-bold">
                            Seja Bem Vinde!
                        </h2>

                        <p className="text-lg sm:text-xl text-slate-600 text-center">
                            Aqui você encontra Medicamentos e Cosméticos com os melhores preços!
                        </p>

                        <div className="flex justify-around gap-4">
                            <ModalProduto />
                        </div>
                    </div>

                    <div className="hidden md:flex justify-center">
                        <img
                            src="https://ik.imagekit.io/dijdduf7u/Projeto%20Bloco%203/home.png"
                            alt="Imagem Página Home"
                            className="w-2/3 m-12"
                        />
                    </div>
                </div>
            </div>
            <div className="bg-linear-to-r from-bg-blue-400 via-green-400 to-blue-500 h-2 w-full">
            </div>

            <ListarProdutos />
            <div className="bg-linear-to-r from-bg-blue-400 via-green-400 to-blue-500 h-2 w-full">
            </div>
        </>
    )
}

export default Home
