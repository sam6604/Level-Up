import { db } from "../../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

export async function saveUserActivities(user, data) {
    await setDoc(doc(db, "activities", user), data);
}

export async function loadUserActivities(user) {
    const snap = await getDoc(doc(db, "activities", user));
    return snap.exists() ? snap.data() : {};
}