export default function StageCard({ stage, onDetails, onEdit, onDelete, busy }) {

  return (
    <article className="min-w-0 break-words bg-white rounded-xl shadow-md p-6 border border-gray-200">

      <h2 className="text-xl font-bold text-blue-900">
        {stage.titre}
      </h2>

      <p className="mt-3">
        Entreprise : {stage.entreprise}
      </p>

      <p>
        Ville : {stage.ville}
      </p>

      <p>
        Domaine : {stage.domaine}
      </p>

      <p>
        Durée : {stage.duree}
      </p>

      <button
        onClick={() => onDetails(stage.id)}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Voir les détails
      </button>

      <div className="flex gap-4 mt-4 text-sm">
        <button disabled={busy} onClick={() => onEdit(stage)}>Modifier</button>
        <button disabled={busy} className="text-red-700" onClick={() => onDelete(stage)}>Supprimer</button>
      </div>
    </article>
  )
}