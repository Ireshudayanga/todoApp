// const BASE = import.meta.env.VITE_API_URL;

// export async function fetchTodos(owner) {
//   const res = await fetch(`${BASE}/api/todos${owner ? `?owner=${owner}` : ""}`);
//   if (!res.ok) throw new Error("Failed to fetch todos");
//   return res.json();
// }

// export async function createTodo(text, owner) {
//   const res = await fetch(`${BASE}/api/todos`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ text, owner }),
//   });
//   if (!res.ok) throw new Error("Failed to create todo");
//   return res.json();
// }

// export async function updateTodo(id, payload) {
//   const res = await fetch(`${BASE}/api/todos/${id}`, {
//     method: "PATCH",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });
//   if (!res.ok) throw new Error("Failed to update todo");
//   return res.json();
// }

// export async function deleteTodo(id) {
//   const res = await fetch(`${BASE}/api/todos/${id}`, { method: "DELETE" });
//   if (!res.ok) throw new Error("Failed to delete todo");
//   return res.json();
// }


import {
  collection, addDoc, doc, updateDoc, deleteDoc,
  getDocs, query, where
} from "firebase/firestore";
import { db } from "./firebase";


const todosCol = collection(db, "todos");

export async function fetchTodos(owner) {
  
  if (owner) {
    const [mineSnap, publicSnap] = await Promise.all([
      getDocs(query(todosCol, where("owner", "==", owner))),
      getDocs(query(todosCol, where("owner", "==", null))),
    ]);
    const mine = mineSnap.docs.map(d => ({ _id: d.id, ...d.data() }));
    const pub  = publicSnap.docs.map(d => ({ _id: d.id, ...d.data() }));
    return [...mine, ...pub].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
  }


  const allSnap = await getDocs(todosCol);
  const rows = allSnap.docs.map(d => ({ _id: d.id, ...d.data() }));
  return rows.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

export async function createTodo(text, owner) {
  const payload = {
    text: text.trim(),
    done: false,
    owner: owner ? owner.trim().toLowerCase() : null,
    createdAt: Date.now(),
  };
  const ref = await addDoc(todosCol, payload);
  return { _id: ref.id, ...payload };
}

export async function updateTodo(id, patch) {
  const updates = {};
  if (typeof patch.text === "string") updates.text = patch.text.trim();
  if (typeof patch.done === "boolean") updates.done = patch.done;
  await updateDoc(doc(db, "todos", id), updates);
  return { _id: id, ...updates };
}

export async function deleteTodo(id) {
  await deleteDoc(doc(db, "todos", id));
  return { ok: true };
}
