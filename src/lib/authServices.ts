import { auth, db } from "./firebase"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { doc, setDoc } from "firebase/firestore"

interface Props {
  email: string,
  password: string,
  firstName: string
  phone: number
}

export const registerUser = async ({ email, password, firstName, phone}: Props) => {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  )
  const user = userCredential.user

  await setDoc(doc(db, "usuarios", user.uid), {
    email: user.email,
    role: "customer", // Rol por defecto
    firstName: firstName,
    phone: phone,
    createdAt: new Date(),
  })

  return user
}
