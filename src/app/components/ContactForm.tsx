"use client";

import { useState, FormEvent } from "react";

const motifs = [
  "Rééducation post-opératoire",
  "Kinésithérapie du sport",
  "Rééducation neurologique",
  "Mal de dos & posture",
  "Rééducation respiratoire",
  "Drainage lymphatique",
  "Autre",
];

const praticiens = [
  "Pas de préférence",
  "Marie Leconte",
  "Thomas Bernard",
  "Sophie Mariani",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    motif: "",
    date: "",
    praticien: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-sky-100 rounded-full flex items-center justify-center mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-sky-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-jakarta text-2xl font-bold text-slate-800 mb-2">
          Demande envoyée !
        </h3>
        <p className="text-slate-500">
          Nous vous contacterons dans les plus brefs délais pour confirmer votre
          rendez-vous.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sky-500 hover:text-sky-600 font-medium underline"
        >
          Envoyer une nouvelle demande
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition";

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Nom <span className="text-sky-500">*</span>
        </label>
        <input
          type="text"
          name="nom"
          required
          value={form.nom}
          onChange={handleChange}
          placeholder="Dupont"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Prénom <span className="text-sky-500">*</span>
        </label>
        <input
          type="text"
          name="prenom"
          required
          value={form.prenom}
          onChange={handleChange}
          placeholder="Jean"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Email <span className="text-sky-500">*</span>
        </label>
        <input
          type="email"
          name="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="jean.dupont@email.com"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Téléphone <span className="text-sky-500">*</span>
        </label>
        <input
          type="tel"
          name="telephone"
          required
          value={form.telephone}
          onChange={handleChange}
          placeholder="06 12 34 56 78"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Motif de consultation <span className="text-sky-500">*</span>
        </label>
        <select
          name="motif"
          required
          value={form.motif}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="">Sélectionnez un motif</option>
          {motifs.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Date souhaitée <span className="text-sky-500">*</span>
        </label>
        <input
          type="date"
          name="date"
          required
          value={form.date}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="sm:col-span-2">
        <label className="block text-sm font-medium text-slate-600 mb-1">
          Praticien souhaité
        </label>
        <select
          name="praticien"
          value={form.praticien}
          onChange={handleChange}
          className={inputClass}
        >
          {praticiens.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-4 rounded-xl transition-colors text-lg"
        >
          Envoyer ma demande
        </button>
      </div>
    </form>
  );
}
