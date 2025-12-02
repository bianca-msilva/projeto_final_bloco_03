import { GithubLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {
    let data = new Date().getFullYear()

    return (
        <div className="flex flex-col md:flex-row justify-around bg-cyan-700 py-12 mx-auto items-center w-full
        gap-10 md:gap-0 px-6">

            <div className="flex flex-col text-slate-200 max-w-xl text-center md:text-left">
                <h2 className="text-xl md:text-2xl font-bold">
                    Cuidar de talentos é construir o futuro.
                </h2>

                <h3 className="text-lg md:text-xl mb-3 font-semibold">
                    Entre em contato conosco!
                </h3>

                <p className="text-light">Generation | {data}</p>
            </div>
            <div>

                <p className="text-sm sm:text-lg text-slate-200 mb-3 font-medium">Acompanhe nossas redes sociais!</p>

                <div className="flex gap-4 justify-center">
                    <a href="#" target="_blank" className="hover:text-cyan-500 transition cursor-pointer">
                        <LinkedinLogoIcon size={32} weight="bold" />
                    </a>

                    <a href="#" target="_blank" className="hover:text-cyan-400 transition cursor-pointer">
                        <InstagramLogoIcon size={32} weight="bold" className="hover:text-cyan-500 transition" />
                    </a>

                    <a href="#" target="_blank" className="hover:cyan-rose-400 transition cursor-pointer">
                        <GithubLogoIcon size={32} weight="bold" className="hover:text-cyan-500 transition" />
                    </a>
                </div>

            </div>
        </div>
    )
}

export default Footer
