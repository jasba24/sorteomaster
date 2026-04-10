/**
 * Lógica de generación de boletas para SorteoMaster
 */

// Genera un número aleatorio de 4 cifras formateado como string (0000 - 9999)
export const generateSingleTicket = (): string => {
  const number = Math.floor(Math.random() * 10000)
  return number.toString().padStart(4, "0")
}

// Genera un paquete de boletas únicas
export const generateTicketBatch = (
  quantity: number,
  existingTickets: string[] = [],
): string[] => {
  const newTickets = new Set<string>()

  while (newTickets.size < quantity) {
    const ticket = generateSingleTicket()
    // Verifica que no esté en el paquete actual ni en los ya vendidos (simulado)
    if (!existingTickets.includes(ticket)) {
      newTickets.add(ticket)
    }
  }

  return Array.from(newTickets)
}

// Configuración de los combos según lo pedido por José Miguel
export const SORTEO_COMBOS = [
  { id: "combo-5", quantity: 5, price: 50000, label: "Combo Básico" },
  {
    id: "combo-10",
    quantity: 10,
    price: 100000,
    label: "Combo Plata",
    popular: true,
  },
  { id: "combo-15", quantity: 15, price: 150000, label: "Combo Oro" },
  { id: "combo-20", quantity: 20, price: 200000, label: "Combo Diamante", isPopular: true },
]
