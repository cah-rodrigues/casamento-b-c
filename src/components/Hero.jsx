import fotoCasal from "../assets/pre-wedding-foto.jpg";
import Countdown from "./Countdown";
import SpotifyPlayer from "./SpotifyPlayer";

function Hero() {
    return (
    <>
        <section className="relative min-h-screen overflow-x-hidden">

            {/*Imagem de fundo*/}
            <img 
                src={fotoCasal} 
                alt="Breno e Carla"
                className="absolute inset-0 h-full w-full object-cover" 
            />

            {/*Overlay escuro*/}
            <div className="absolute inset-0 bg-black/40"></div>

            {/*Conteúdo*/}
            <div className="mt-12 relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-6">

                <p className="mb-2 uppercase tracking-[0.4em] text-sm md:text-base">
                    Nosso Casamento
                </p>

               <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl mb-4 leading-tight">
                <span className="block md:inline">Breno Daniel</span>{" "}
                 <span className="block md:inline">&</span>{" "}
                <span className="block md:inline">Carla Cristina</span>
                </h1>

                <p className="uppercase tracking-[0.25em] text-xs sm:text-sm md:text-2xl">
                    03 de Janeiro de 2027 <br />
                    Rochedo - MS
                </p>

                <Countdown/>

                <a
                    href="https://us06web.zoom.us/j/89650784391?pwd=K2OTkLpQTJNSVtuVrfntQFdluM6cf4.1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/20 px-7 py-4 text-white backdrop-blur-sm transition hover:bg-white/30"
                    >
                <span>▷</span>
                Assistir à cerimônia pelo Zoom
                </a>

                <p className="mt-8 uppercase tracking-[0.2em] text-sm md:text-1xl">
                    Será uma alegria ter você conosco <br />
                    ♡ <br />
                    Com carinho, Breno & Carla <br />
                </p>

                {/* Spotify no celular */}
                <div className="mt-10 md:hidden">
                    <SpotifyPlayer />
                </div>

            </div>

        </section>

        <div className="hidden md:block fixed bottom-6 right-6 z-50">
            <SpotifyPlayer />
        </div>
    </>
    );
}

export default Hero;