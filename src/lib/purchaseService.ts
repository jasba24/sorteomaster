import { db } from "./firebase"
import {
  collection,
  doc,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore"
import { generateSingleTicket } from "./tickets"
import type { PurchaseRecord, UserData } from "@/types/types"

export const processPurchase = async (
  userId: string,
  quantity: number,
  userData: UserData,
): Promise<PurchaseRecord> => {
  const purchaseRef = doc(collection(db, "ventas"))
  const globalStatsRef = doc(db, "config", "stats")

  return await runTransaction(db, async (transaction) => {
    // 1. Generar números y verificar disponibilidad
    const numbers: string[] = []
    while (numbers.length < quantity) {
      const candidate = generateSingleTicket()
      const ticketRef = doc(db, "sold_tickets", candidate)
      const ticketSnap = await transaction.get(ticketRef)

      if (!ticketSnap.exists()) {
        numbers.push(candidate)
        // Marcamos el ticket como vendido dentro de la transacción
        transaction.set(ticketRef, {
          ownerId: userId,
          timestamp: serverTimestamp(),
        })
      }
    }

    const transactionId = `SM-${Math.random().toString(36).substring(7).toUpperCase()}`

    const record: PurchaseRecord = {
      id: purchaseRef.id,
      numbers,
      userData,
      totalAmount: quantity * 10000,
      timestamp: new Date(),
      transactionId,
    }

    // 2. Guardar la venta principal
    transaction.set(purchaseRef, {
      ...record,
      userId,
      createdAt: serverTimestamp(),
    })

    return record
  })
}
