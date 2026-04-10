import ComboSelector from "@/components/sorteo/ComboSelector"
import { ShieldCheck, ShoppingCart, Trash2 } from "lucide-react"
import type { SorteoState } from "@/types/types"

interface Props {
  state: SorteoState
  onSelect: (q: number) => void
  onNext: () => void
}

function SelectingView({ state, onSelect, onNext }: Props) {
  const total = state.selectedQuantity * 10000

  return (
    <div className="flex flex-col gap-8 animate-fade-in-up">
      {/* Banner Full Width */}
      <section className="bg-primary p-8 md:p-12 rounded-[2rem] text-white relative overflow-hidden shadow-2xl w-full">
        <div className="relative z-10 max-w-2xl">
          <span className="text-[10px] font-black bg-accent px-3 py-1 rounded-full mb-4 inline-block tracking-widest">
            SORTEO EN VIVO
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
            Gana el Premio Mayor
          </h1>
          <p className="opacity-80 text-lg">
            Elige un combo y deja que la suerte haga el resto. Números
            automáticos de 4 cifras asignados al instante.
          </p>
        </div>
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute right-10 top-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl animate-pulse"></div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Carrito - Ahora debajo del banner y antes que el selector en móvil */}
        <div className="lg:col-span-1 order-1 lg:order-2">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg flex items-center gap-2 text-gray-800">
                <ShoppingCart className="w-5 h-5 text-primary" /> Carrito de
                Compras
              </h3>
              {state.selectedQuantity > 0 && (
                <button
                  onClick={() => onSelect(0)}
                  className="text-red-400 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>

            {state.selectedQuantity === 0 ? (
              <div className="py-12 text-center text-gray-400 text-sm border-2 border-dashed border-gray-100 rounded-2xl">
                Selecciona un combo de boletas
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-2xl flex justify-between items-center border border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 uppercase">
                      Seleccionado
                    </span>
                    <span className="font-black text-gray-800 text-lg">
                      {state.selectedQuantity} Boletas
                    </span>
                  </div>
                  <span className="font-black text-primary text-xl">
                    ${total.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => onNext}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-lg"
                >
                  Finalizar Compra
                </button>
                <div className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-500" /> Transacción
                  Segura
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Selector de Combos */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <ComboSelector
            selectedQuantity={state.selectedQuantity}
            onSelect={onSelect}
          />
        </div>
      </div>
    </div>
  )
}

export default SelectingView
