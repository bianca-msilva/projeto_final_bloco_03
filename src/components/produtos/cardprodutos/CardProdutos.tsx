import { PencilIcon, TrashIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'
import type Produto from '../../../models/Produto'

interface CardProdutoProps {
    produto: Produto
}

// Indica o tipo do atributo que seja usado na função
function CardProdutos({ produto }: CardProdutoProps) {
    return (
        <div className="flex flex-col justify-between overflow-hidden bg-slate-50 rounded-lg border border-slate-200 hover:border-cyan-400 hover:shadow-lg transition-all duration-300">
            <div className="flex items-end justify-end pt-3 pr-3 gap-2">
                <Link to={`/editarproduto/${produto.id}`}>
                    <PencilIcon
                        size={22}
                        className="text-slate-400 hover:text-green-600 transition-colors"
                        weight="regular"
                    />
                </Link>

                <Link to={`/deletarproduto/${produto.id}`}>
                    <TrashIcon
                        size={22}
                        className="text-slate-400 hover:text-red-400 transition-colors"
                        weight="regular"
                    />
                </Link>
            </div>

            <div className="py-6 px-4">
                <div className="bg-slate-100 rounded-lg p-4 mb-4">
                    <img
                        src={produto?.foto}
                        className="mx-auto h-44 max-w-75 object-contain"
                        alt="Foto do produto"
                    />
                </div>

                <div className="space-y-2">
                    <p className="text-sm text-slate-600 text-center tracking-wide uppercase font-light">
                        {produto.nome}
                    </p>
                    <h3 className="text-2xl font-semibold text-slate-800 text-center">
                        {Intl.NumberFormat('pt-br', {
							style: 'currency',
							currency: 'BRL',
						}).format(produto.preco)
						}
                    </h3>
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-xs text-slate-500 uppercase tracking-wider">
                            {produto.categoria?.nome}
                        </span>
                        <span className="w-1 h-1 bg-amber-500 rounded-full"></span>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap">
                <button
                    className="flex items-center justify-center w-full py-3 text-slate-50 text-sm sm:text-lg font-semibold tracking-wide bg-blue-500 hover:bg-cyan-800 transition-colors duration-300"
                    onClick={() => alert('Função em Desenvolvimento!')}
                >
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    )
}

export default CardProdutos