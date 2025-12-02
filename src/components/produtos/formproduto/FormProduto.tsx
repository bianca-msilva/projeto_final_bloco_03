import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import type Produto from "../../../models/Produto";
import { cadastrar, listar, atualizar } from "../../../services/Service";

function FormProduto() {

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false);

    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [categoria, setCategoria] = useState<Categoria>({
        id: 0,
        nome: "",
    });

    const [produto, setProduto] = useState<Produto>({} as Produto);

    const { id } = useParams<{ id: string }>();


    // -------------------------------
    // BUSCAR CATEGORIAS
    // -------------------------------
    async function buscarCategorias() {
        try {
            await listar("/categorias", setCategorias);
        } catch {
            alert("Erro ao listar categorias!");
        }
    }

    // -------------------------------
    // BUSCAR PRODUTO PARA EDIÇÃO
    // -------------------------------
    async function buscarProdutoPorId(id: string) {
        try {
            await listar(`/produtos/${id}`, setProduto)
        } catch (error: any) {
            alert('Erro ao buscar produto!')
        }
    }

    // -------------------------------
    // USEEFFECTS
    // -------------------------------
    useEffect(() => {
        buscarCategorias();
    }, []);

    useEffect(() => {
        if (id) {
            buscarProdutoPorId(id);
        }
    }, [id]);



    // -------------------------------
    // ATUALIZAR CAMPOS DO PRODUTO
    // -------------------------------
    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setProduto({
            ...produto,
            [e.target.name]: e.target.value,
            categoria: categoria
        });
    }


    // -------------------------------
    // ATUALIZA A CATEGORIA SELECIONADA
    // -------------------------------
    function selecionarCategoria(e: ChangeEvent<HTMLSelectElement>) {
        const idCategoria = Number(e.target.value);

        const categoriaSelecionada = categorias.find(cat => cat.id === idCategoria);

        if (categoriaSelecionada) {
            setCategoria(categoriaSelecionada);

            setProduto({
                ...produto,
                categoria: categoriaSelecionada
            });
        }
    }


    // -------------------------------
    // SUBMIT DO FORM
    // -------------------------------
    async function gerarNovoProduto(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        try {

            if (id) {
                // EDITAR
                await atualizar(`/produtos`, produto, setProduto);
                alert("Produto atualizado com sucesso!");
            } else {
                // CADASTRAR
                await cadastrar("/produtos", produto, setProduto);
                alert("Produto cadastrado com sucesso!");
            }

            navigate("/produtos");

        } catch {
            alert("Erro ao salvar produto!");
        } finally {
            setIsLoading(false);
        }
    }



    return (
        <div className="container flex flex-col mx-auto items-center">
            <h1 className="text-4xl text-center my-8">
                {id ? "Editar Produto" : "Cadastrar Produto"}
            </h1>

            <form className="flex flex-col w-1/2 gap-4 mb-14" onSubmit={gerarNovoProduto}>

                <label htmlFor="foto">Foto do Produto</label>
                <input
                    type="text"
                    placeholder="URL da imagem"
                    name="foto"
                    value={produto.foto}
                    onChange={atualizarEstado}
                    required
                    className="border-2 border-slate-700 rounded p-2"
                />

                {/* Nome */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="nome">Nome do Produto</label>
                    <input
                        type="text"
                        placeholder="Nome"
                        name="nome"
                        value={produto.nome}
                        onChange={atualizarEstado}
                        required
                        className="border-2 border-slate-700 rounded p-2"
                    />
                </div>

                {/* Preço */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="preco">Preço</label>
                    <input
                        type="number"
                        step=".01"
                        placeholder="Preço"
                        name="preco"
                        value={produto.preco}
                        onChange={atualizarEstado}
                        required
                        className="border-2 border-slate-700 rounded p-2"
                    />
                </div>

                {/* Categoria */}
                <div className="flex flex-col gap-2">
                    <p>Categoria do Produto</p>
                    <select
                        name="categoria"
                        onChange={selecionarCategoria}
                        value={categoria.id || ""}
                        className="border p-2 border-slate-800 rounded"
                    >
                        <option value="" disabled>Selecione uma Categoria</option>

                        {categorias.map(cat => (
                            <option key={cat.id} value={cat.id}>
                                {cat.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="rounded disabled:bg-slate-200 bg-indigo-400 hover:bg-indigo-800 text-white font-bold w-1/2 mx-auto py-2 flex justify-center"
                >
                    {isLoading ? "Salvando..." : (id ? "Atualizar" : "Cadastrar")}
                </button>
            </form>
        </div>
    );
}

export default FormProduto;
