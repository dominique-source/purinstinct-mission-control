"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useStudio } from "./provider";
import type { FundingEntry, FundingSource, FundingStatus } from "@/types";
import "./funding-thermometer.css";

const categories: { value: FundingSource; label: string }[] = [
  { value: "sponsors", label: "Commandites PürInstinct" },
  { value: "media", label: "Commandites Dom Soucy Media" },
  { value: "schools", label: "Contrats et paiements des écoles" },
  { value: "public", label: "Contributions du public" },
  { value: "elected", label: "Élus et programmes publics" },
  { value: "grants", label: "Subventions et fondations" },
  { value: "sales", label: "Ventes de matériel" },
  { value: "loans", label: "Prêts bancaires ou privés" },
  { value: "supplier", label: "Crédit fournisseur / paiements étalés" },
  { value: "other", label: "Autres sources" },
];
const statuses: { value: FundingStatus; label: string }[] = [
  { value: "prospect", label: "Piste à explorer" },
  { value: "negotiating", label: "En discussion" },
  { value: "confirmed", label: "Engagement confirmé" },
  { value: "received", label: "Argent reçu / financement disponible" },
];
const cad = (v: number) => new Intl.NumberFormat("fr-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(v);
const label = (v: FundingSource) => categories.find((c) => c.value === v)?.label ?? v;
const statusLabel = (v: FundingStatus) => statuses.find((s) => s.value === v)?.label ?? v;

export function FundingThermometer() {
  const { state, ready, update } = useStudio();
  const tracker = state.fundingTracker;
  const target = tracker?.target ?? 500000;
  const entries = tracker?.entries ?? [];
  const [showForm, setShowForm] = useState(false);
  const [source, setSource] = useState("");
  const [type, setType] = useState<FundingSource>("sponsors");
  const [status, setStatus] = useState<FundingStatus>("prospect");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [goal, setGoal] = useState("");
  const [editingGoal, setEditingGoal] = useState(false);
  const [message, setMessage] = useState("");

  const totals = useMemo(() => {
    const secured = entries.filter((e) => e.status === "confirmed" || e.status === "received").reduce((n, e) => n + e.amount, 0);
    const received = entries.filter((e) => e.status === "received").reduce((n, e) => n + e.amount, 0);
    const pipeline = entries.filter((e) => e.status === "prospect" || e.status === "negotiating").reduce((n, e) => n + e.amount, 0);
    return { secured, received, pipeline, remaining: Math.max(0, target - secured), percent: target > 0 ? Math.min(100, (secured / target) * 100) : 0 };
  }, [entries, target]);

  function addEntry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = Number(amount);
    if (!source.trim() || !Number.isFinite(value) || value <= 0) { setMessage("Saisir une source et un montant positif."); return; }
    const entry: FundingEntry = {
      id: crypto.randomUUID(), source: source.trim(), type, status,
      amount: Math.round(value * 100) / 100,
      note: note.trim(), updatedAt: new Date().toISOString(),
    };
    update((s) => ({
      ...s, fundingTracker: {
        target: s.fundingTracker?.target ?? 500000,
        entries: [...(s.fundingTracker?.entries ?? []), entry],
      },
    }));
    setSource(""); setAmount(""); setNote(""); setStatus("prospect"); setShowForm(false);
    setMessage("Source enregistrée. Les pistes ne sont pas comptées comme argent sécurisé.");
  }

  function changeStatus(id: string, next: FundingStatus) {
    update((s) => ({
      ...s, fundingTracker: {
        target: s.fundingTracker?.target ?? 500000,
        entries: (s.fundingTracker?.entries ?? []).map((e) =>
          e.id === id ? { ...e, status: next, updatedAt: new Date().toISOString() } : e),
      },
    }));
    setMessage("Statut mis à jour.");
  }

  function remove(id: string) {
    if (!window.confirm("Retirer cette source du suivi financier ?")) return;
    update((s) => ({
      ...s, fundingTracker: {
        target: s.fundingTracker?.target ?? 500000,
        entries: (s.fundingTracker?.entries ?? []).filter((e) => e.id !== id),
      },
    }));
    setMessage("Source retirée.");
  }

  function saveGoal(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = Number(goal);
    if (!Number.isFinite(value) || value <= 0 || value > 1000000000) {
      setMessage("L'objectif doit être un montant positif réaliste.");
      return;
    }
    update((s) => ({
      ...s, fundingTracker: {
        target: Math.round(value), entries: s.fundingTracker?.entries ?? [],
      },
    }));
    setEditingGoal(false); setMessage("Objectif financier actualisé.");
  }

  return (
    <section className="fund-thermometer" aria-labelledby="fund-title">
      <header className="fund-head">
        <div>
          <p className="fund-kicker">PÜRINSTINCT GAMES / FINANCEMENT 2027</p>
          <h2 id="fund-title">THERMOMÈTRE DE FINANCEMENT</h2>
          <p>Suivi quotidien du capital à mobiliser pour le lancement.</p>
        </div>
        <button type="button" className="fund-action" onClick={() => { setGoal(String(target)); setEditingGoal(!editingGoal); }} disabled={!ready}>
          Modifier l'objectif
        </button>
      </header>
      {editingGoal && (
        <form className="fund-goal-form" onSubmit={saveGoal}>
          <label>Nouvel objectif (CAD) <input type="number" min="1" step="1" value={goal} onChange={(e) => setGoal(e.target.value)} required /></label>
          <button type="submit">Enregistrer</button>
        </form>
      )}
      <div className="fund-main">
        <div className="fund-chart" role="img" aria-label={`${cad(totals.secured)} sécurisés sur ${cad(target)}, soit ${totals.percent.toFixed(1)} pour cent`}>
          <div className="fund-tube"><span className="fund-tube-fill" style={{ height: `${totals.percent}%` }} /></div>
          <div className="fund-bulb" />
          <span className="fund-percent">{totals.percent.toFixed(1).replace(".", ",")} %</span>
        </div>
        <div className="fund-summary">
          <p className="fund-target-label">OBJECTIF GLOBAL</p>
          <strong className="fund-target">{cad(target)}</strong>
          <div className="fund-progress-track" role="progressbar" aria-label="Financement sécurisé" aria-valuenow={Math.round(totals.percent)} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${totals.percent}%` }} />
          </div>
          <div className="fund-numbers">
            <div><small>SÉCURISÉ (ENGAGEMENTS + DISPONIBLE)</small><strong>{cad(totals.secured)}</strong></div>
            <div><small>RESTE À FINANCER</small><strong>{cad(totals.remaining)}</strong></div>
            <div><small>DONT DÉJÀ ENCAISSÉ / DISPONIBLE</small><strong>{cad(totals.received)}</strong></div>
            <div><small>PISTES ET DISCUSSIONS (NON COMPTÉES)</small><strong>{cad(totals.pipeline)}</strong></div>
          </div>
        </div>
      </div>
      <p className="fund-caveat">Le montant « sécurisé » comprend seulement les engagements fermes et les fonds réellement disponibles. Une lettre d'intention, une soumission, une demande de subvention ou une proposition non signée restent des pistes. Un étalement fournisseur constitue du financement, pas un don.</p>
      <div className="fund-list-head">
        <h3>Sources de financement <span>{entries.length}</span></h3>
        <button type="button" className="fund-add" onClick={() => setShowForm(!showForm)} disabled={!ready}>{showForm ? "Fermer" : "+ Ajouter une source"}</button>
      </div>
      {showForm && (
        <form className="fund-entry-form" onSubmit={addEntry}>
          <label>Source / partenaire<input value={source} onChange={(e) => setSource(e.target.value)} maxLength={120} placeholder="Ex. : partenaire potentiel" required /></label>
          <label>Catégorie<select value={type} onChange={(e) => setType(e.target.value as FundingSource)}>{categories.map((c) => <option value={c.value} key={c.value}>{c.label}</option>)}</select></label>
          <label>Montant (CAD)<input type="number" min="0.01" max="1000000000" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} required /></label>
          <label>Statut<select value={status} onChange={(e) => setStatus(e.target.value as FundingStatus)}>{statuses.map((s) => <option value={s.value} key={s.value}>{s.label}</option>)}</select></label>
          <label className="fund-wide">Notes (facultatif)<input value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder="Conditions, échéance, prochaine action…" /></label>
          <button className="fund-save" type="submit">Enregistrer cette source</button>
        </form>
      )}
      {entries.length ? (
        <ul className="fund-entries">
          {entries.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).map((e) => (
            <li key={e.id}>
              <div className="fund-entry-name"><strong>{e.source}</strong><small>{label(e.type)} · Mis à jour le {new Date(e.updatedAt).toLocaleDateString("fr-CA", { timeZone: "America/Toronto" })}</small>{e.note && <p>{e.note}</p>}</div>
              <strong className="fund-entry-amount">{cad(e.amount)}</strong>
              <label className="fund-status-label"><span className="sr-only">Statut de {e.source}</span><select value={e.status} onChange={(event) => changeStatus(e.id, event.target.value as FundingStatus)} aria-label={`Statut de ${e.source}`}>{statuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select></label>
              <button type="button" className="fund-delete" aria-label={`Retirer ${e.source}`} onClick={() => remove(e.id)}>Retirer</button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="fund-empty">Aucun montant enregistré pour le moment. L'objectif de 500 000 $ est une hypothèse de financement, pas un montant déjà obtenu.</p>
      )}
      <p className="fund-status-text" role="status">{message}</p>
      <p className="fund-storage-note">Les données sont enregistrées dans la sauvegarde locale de Mission Control sur cet appareil. Elles ne se synchronisent pas encore entre tes appareils.</p>
    </section>
  );
}
