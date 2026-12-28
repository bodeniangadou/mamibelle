"use client";
import { useActionState } from "react";
import { entrer } from "@/app/gestion/actions";

export default function MotDePasse() {
  const [erreur, action, attend] = useActionState(entrer, "");
  return (
    <form action={action} className="champs gestion-entree">
      <label>Mot de passe<input type="password" name="mdp" autoComplete="current-password" required /></label>
      <button className="bouton" disabled={attend}>{attend ? "Un instant…" : "Ouvrir"}</button>
      <p role="alert">{erreur}</p>
    </form>
  );
}
