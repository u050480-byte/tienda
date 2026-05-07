/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Info } from "lucide-react";

export default function App() {
  return (
    <div 
      id="main-container"
      className="min-h-screen bg-[#fefce8] flex flex-col items-center justify-start font-sans overflow-x-hidden relative pb-24"
    >
      {/* Banner de Goku */}
      <motion.div 
        id="banner-goku-hero"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full h-64 md:h-80 overflow-hidden relative shadow-lg mb-8 border-b-8 border-[#fde047]"
      >
        <img 
          src="https://images5.alphacoders.com/606/606297.jpg"
          alt="Goku Banner Hero"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      </motion.div>

      {/* Elementos decorativos de fondo */}
      <div 
        id="decor-1" 
        className="absolute -top-12 -left-12 w-[200px] height-[200px] h-[200px] rounded-full bg-[#facc15] opacity-20 z-0"
      />
      <div 
        id="decor-2" 
        className="absolute -bottom-8 -right-8 w-[150px] height-[150px] h-[150px] rounded-full bg-[#facc15] opacity-20 z-0"
      />

      {/* Contenedor flexible para centrar la card en el espacio restante */}
      {/* Contenedor flexible para centrar la card en el espacio restante */}
      <div className="flex-grow flex items-center justify-center w-full px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          id="card-vibrante"
          className="bg-white p-14 rounded-[40px] shadow-2xl border-[8px] border-[#fde047] text-center max-w-[500px] w-full relative z-10"
        >
          <div 
            id="icon-wrapper"
            className="bg-[#fef08a] w-[100px] h-[100px] rounded-[30px] flex items-center justify-center mx-auto mb-8 shadow-sm"
          >
            <Info size={60} className="text-[#ca8a04]" />
          </div>

          <h1 
            id="title-vibrante"
            className="text-6xl font-[800] text-[#854d0e] tracking-tighter mb-4"
          >
            ¡Hola Mundo!
          </h1>
          
          <p 
            id="desc-vibrante"
            className="text-[#a16207] text-xl font-medium opacity-80 mb-10 leading-relaxed"
          >
            Bienvenido a tu página web más sencilla. Todo lo que necesitas está justo aquí.
          </p>

          <button
            id="btn-vibrante"
            onClick={() => console.log('¡Hola desde la consola vibrante!')}
            className="bg-[#facc15] text-[#854d0e] px-8 py-4 rounded-[20px] font-bold text-lg hover:scale-105 active:scale-95 transition-transform shadow-md cursor-pointer border-none"
          >
            Continuar
          </button>
        </motion.div>
      </div>

      {/* Footer con el nombre del Web Master */}
      <footer 
        id="footer-webmaster"
        className="absolute bottom-6 text-center z-10"
      >
        <p className="text-[#854d0e] font-semibold tracking-wide">
          Gomez Almaro Isaac Alberto
        </p>
        <p className="text-[#854d0e] font-semibold tracking-wide">
          Michelle Bustos Hernández
        </p>
        <p className="text-[#a16207] text-sm font-medium opacity-70 uppercase tracking-[0.2em] mt-1">
          Web Master
        </p>
      </footer>
    </div>
  );
}
