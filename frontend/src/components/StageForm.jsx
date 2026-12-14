import { useState } from 'react'

const fields = [
  ['titre', 'Titre', 150], ['entreprise', 'Entreprise', 100],
  ['ville', 'Ville', 100], ['domaine', 'Domaine', 100],
  ['duree', 'Durée', 50], ['description', 'Description'],
]

export default function StageForm({ stage, busy, onSave, onClose }) {
  const [error, setError] = useState('')
  async function submit(event) {
    event.preventDefault()
    setError('')
    try {
      await onSave(Object.fromEntries(new FormData(event.currentTarget)))
    } catch (err) {
      setError(err.message)
    }
  }

  return <form onSubmit={submit} className="bg-white border rounded-xl p-5 mb-6 grid gap-3">
    <h2 className="font-bold">{stage.id ? 'Modifier une offre' : 'Nouvelle offre'}</h2>
    {fields.map(([name, label, maxLength]) => {
      const Field = name === 'description' ? 'textarea' : 'input'
      return <label key={name}>{label}
        <Field required name={name} defaultValue={stage[name]} maxLength={maxLength} className="block w-full border rounded p-2" />
      </label>
    })}
    {error && <p role="alert">{error}</p>}
    <div className="flex gap-4">
      <button disabled={busy} className="rounded bg-blue-900 text-white px-4 py-2">Enregistrer</button>
      <button type="button" disabled={busy} onClick={onClose}>Annuler</button>
    </div>
  </form>
}
