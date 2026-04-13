import type { RegisterFormData } from "@/types/types"
import { auth, db } from "./firebase"
import { createUserWithEmailAndPassword, User } from "firebase/auth"
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore"

export const registerUser = async (data: RegisterFormData) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    data.email,
    data.password,
  )
  const user = userCredential.user

  await setDoc(doc(db, "usuarios", user.uid), {
    email: data.email,
    cedula: data.idNumber,
    role: "customer", // Rol por defecto
    firstName: data.firstName,
    phone: data.phone,
    createdAt: serverTimestamp(),
  })

  return user
}

export const syncUserProfile = async (
  user: User,
  additionalData?: { idNumber?: string; phone?: string; firstName?: string },
) => {
  const userRef = doc(db, "usuarios", user.uid)
  const userSnap = await getDoc(userRef)

  if (!userSnap.exists()) {
    const newUserProfile = {
      uid: user.uid,
      email: user.email,
      firstName: additionalData?.firstName || user.displayName || "Usuario",
      idNumber: additionalData?.idNumber || null,
      phone: additionalData?.phone || null,
      role: "customer",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }
    await setDoc(userRef, newUserProfile)
    return newUserProfile
  } else {
    return userSnap.data()
  }
}

export const updateUserProfile = async (
  uid: string,
  data: { idNumber: string; phone: string },
) => {
  const userRef = doc(db, "usuarios", uid)
  await updateDoc(userRef, {
    ...data,
    updateAt: serverTimestamp(),
  })
}
