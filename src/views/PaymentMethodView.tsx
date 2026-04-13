import { Banknote, CreditCard, Smartphone } from "lucide-react"

interface Props {
  total: number
  onSelect: (method: string) => void
}

function CheckoutView({ total, onSelect }: Props) {
  const methods = [
    {
      id: "card",
      name: "Tarjeta Crédito/Débito",
      icon: <CreditCard />,
      color: "bg-blue-500",
    },
    {
      id: "pse",
      name: "PSE (Cuenta de Ahorros)",
      icon: <Smartphone />,
      color: "bg-purple-600",
    },
    {
      id: "nequi",
      name: "Nequi / Daviplata",
      icon: <Banknote />,
      color: "bg-pink-500",
    },
  ]
  return (
    <div className="max-w-xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black">Método de Pago</h2>
        <p className="text-gray-500 text-lg">
          Total a pagar:{" "}
          <span className="text-primary font-bold">
            ${total.toLocaleString()}
          </span>
        </p>
      </div>

      <div className="grid gap-4">
        {methods.map((method) => (
          <button
            key={method.id}
            onClick={() => onSelect(method.id)}
            className="flex items-center p-6 bg-white border-2 border-gray-100 rounded-3xl hover:border-primary hover:shadow-xl transition-all group"
          >
            <div
              className={`w-12 h-12 ${method.color} text-white rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}
            >
              {method.icon}
            </div>
            <span className="text-lg font-bold text-gray-700">
              {method.name}
            </span>
          </button>
        ))}
      </div>

      <p className="text-center text-[10px] text-gray-400 uppercase font-black tracking-widest">
        Pagos procesados de forma segura por Wompi
      </p>
    </div>
  )
}

export default CheckoutView
