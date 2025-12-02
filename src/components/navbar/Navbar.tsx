import { SignOutIcon, User } from "@phosphor-icons/react"
import { Link } from "react-router-dom"


function Navbar() {
    return (
        <div className="w-full bg-cyan-900 text-slate-100 shadow-sm sticky top-0 z-50">
            <div className="container mx-auto flex flex-wrap items-center justify-between py-4 px-8 gap-4">

                <Link to="/" className="flex gap-2 justify-center items-center">
                    <img src="https://ik.imagekit.io/dijdduf7u/Projeto%20Bloco%203/favicon.png"
                        alt="Logo Farmácia"
                        className="w-12 hover:opacity-80 transition"
                    />
                    <p className="font-semibold text-xl">Farmácia</p>
                </Link>

                <div className="flex gap-4">
                    <Link to="/categorias" className="hover:text-green-200 hover:font-semibold cursor-pointer transition">
                        Categorias
                    </Link>
                    <Link to="/produtos" className="hover:text-green-200 hover:font-semibold cursor-pointer transition">
                        Produtos
                    </Link>
                    <Link to="/cadastrarcategoria" className="hover:text-green-200 hover:font-semibold cursor-pointer transition">
                        Cadastrar categoria
                    </Link>
                    <User size={26} weight="bold" className="hover:text-cyan-500 transition" />
                    <SignOutIcon size={26} weight="bold" className="hover:text-cyan-500 transition" />
                </div>
            </div>
        </div>
    )
}

export default Navbar
