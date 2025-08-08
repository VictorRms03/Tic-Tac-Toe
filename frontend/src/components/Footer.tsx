import Link from 'next/link';

/**
 * Gera a seção de rodapé do jogo Tic Tac Toe: Online
 * @returns Seção de Rodapé do jogo
 */
export default function Footer() {
    return (
        <footer className="w-full px-6 py-4 shadow-lg sticky top-0 z-50">
            <div className="max-11/12 sm:max-w-9/12  mx-auto flex items-center justify-between gap-6">

                <Link href="https://victor-ramos.vercel.app/" target="_blank" className="group bg-black border-2 border-white px-3 py-2 rounded
                    transition flex items-center hover:bg-white hover:border-black ">
                    <span className="font-bold text-white group-hover:text-black text-xs md:text-lg text-center"> Criado p/ Victor Ramos </span>
                </Link>

                <span className='text-center font-bold'>⚠ A API pode demorar 50 segundos ou mais para responder à 1ª requisição ⚠</span>
                
                <Link href="https://github.com/VictorRms03/Tic-Tac-Toe" target="_blank" className="group bg-black border-2 border-white px-3 py-2 rounded
                    transition flex items-center hover:bg-white hover:border-black ">
                    <span className="font-bold text-white group-hover:text-black text-xs md:text-lg text-center"> Acessar Projeto </span>
                </Link>

            </div>
        </footer>
    );
}