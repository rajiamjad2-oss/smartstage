import { useState, useEffect } from 'react'

import StageForm from './components/StageForm.jsx'
import { createStage, updateStage, deleteStage } from './services/stageService.js'
import Header from './components/Header.jsx'
import StageCard from './components/StageCard.jsx'

import {
  getStages,
  getStageById
} from './services/stageService.js'


export default function App() {

  // Q4 : Déclaration des états

  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [ville, setVille] = useState('')
  const [selectedStage, setSelectedStage] = useState(null)


  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)

  async function saveStage(data) {
    setBusy(true)
    try {
      if (editing.id) await updateStage(editing.id, data)
      else await createStage(data)
      setEditing(null)
      await chargerStages()
    } finally {
      setBusy(false)
    }
  }

  async function removeStage(stage) {
    if (!window.confirm('Supprimer ' + stage.titre + ' ?')) return
    setBusy(true)
    try {
      await deleteStage(stage.id)
      await chargerStages()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  // Fonction de chargement des offres

  async function chargerStages() {

    try {

      setLoading(true)
      setLoadError('')
      setError('')

      const data = await getStages()

      setStages(data)
      setVille(current => data.some(stage => stage.ville === current) ? current : '')

    } catch (err) {

      setLoadError(err.message)

    } finally {

      setLoading(false)

    }
  }


  // Q5 : Charger les offres au montage

  useEffect(() => {

    chargerStages()

  }, [])


  // Q7 : Recherche et filtrage

  const filteredStages = stages.filter(stage => {

    const matchTitre = stage.titre
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchVille =
      ville === '' || stage.ville === ville

    return matchTitre && matchVille

  })


  // Récupérer les villes sans répétition

  const villes = [
    ...new Set(stages.map(stage => stage.ville))
  ]


  // Q7 : Réinitialiser les filtres

  function resetFilters() {

    setSearch('')
    setVille('')

  }


  // Q9 : Afficher les détails

  async function afficherDetails(id) {

    try {

      setError('')

      const data = await getStageById(id)

      setSelectedStage(data)

    } catch (err) {

      setError(err.message)

    }
  }


  // Q9 : Fermer les détails

  function fermerDetails() {

    setSelectedStage(null)

  }


  return (

    <div className="min-h-screen bg-gray-100">

      <Header />

      <main className="max-w-6xl mx-auto p-6">

        <button className="mb-5 rounded bg-blue-900 px-4 py-2 text-white" onClick={() => setEditing({})}>Ajouter une offre</button>
        {editing && <StageForm key={editing.id || 'new'} stage={editing} busy={busy} onSave={saveStage} onClose={() => setEditing(null)} />}
        {/* Q7 : Recherche */}

        <div className="flex flex-col md:flex-row gap-4 mb-6">

          <input
            type="text"
            placeholder="Rechercher un stage"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded p-3 bg-white flex-1"
          />


          {/* Q7 : Filtrage par ville */}

          <select aria-label="Filtrer par ville"
            value={ville}
            onChange={e => setVille(e.target.value)}
            className="border rounded p-3 bg-white"
          >

            <option value="">
              Toutes les villes
            </option>

            {villes.map(v => (

              <option key={v} value={v}>
                {v}
              </option>

            ))}

          </select>


          <button
            onClick={resetFilters}
            className="bg-gray-800 text-white p-3 rounded"
          >
            Réinitialiser
          </button>

        </div>


        {/* Chargement */}

        {loading && (
          <p>Chargement des offres...</p>
        )}


        {/* Gestion des erreurs */}

        {(error || loadError) && (
          <p role="alert" className="text-red-600">
            {error || loadError}
          </p>
        )}


        {/* Q8 : Nombre de résultats */}

        {!loading && !loadError && (

          <>

            <p className="mb-4 font-bold">
              {filteredStages.length} offre(s) trouvée(s)
            </p>

            {filteredStages.length === 0 && (
              <p>Aucune offre trouvée.</p>
            )}


            {/* Q6 et Q10 : Affichage des cartes */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {filteredStages.map(stage => (

                <StageCard
                  key={stage.id}
                  stage={stage}
                  onEdit={setEditing}
                  onDelete={removeStage}
                  busy={busy}
                  onDetails={afficherDetails}
                />

              ))}

            </div>

          </>

        )}


        {/* Q9 : Affichage des détails */}

        {selectedStage && (

          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">

            <div role="dialog" aria-modal="true" aria-label={selectedStage.titre} className="bg-white p-8 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto break-words">

              <h2 className="text-2xl font-bold">
                {selectedStage.titre}
              </h2>

              <p>Entreprise : {selectedStage.entreprise}</p>

              <p>Ville : {selectedStage.ville}</p>

              <p>Domaine : {selectedStage.domaine}</p>

              <p>Durée : {selectedStage.duree}</p>

              <p className="mt-4">
                {selectedStage.description}
              </p>

              <button
                onClick={fermerDetails}
                className="bg-red-600 text-white p-3 mt-4 rounded"
              >
                Fermer
              </button>

            </div>

          </div>

        )}

      </main>

    </div>

  )
}