const base = import.meta.env.VITE_API_URL || 'http://localhost:3000'

async function request(path = '', method = 'GET', data) {
  let response
  try {
    response = await fetch(base + '/stages' + path, {
      method,
      headers: data ? { 'Content-Type': 'application/json' } : undefined,
      body: data ? JSON.stringify(data) : undefined,
    })
  } catch {
    throw new Error('Serveur indisponible. Vérifiez la connexion puis réessayez.')
  }
  const result = await response.json()
  if (!response.ok) throw new Error(result.message || 'La requête a échoué.')
  return result
}

export const getStages = () => request()
export const getStageById = id => request('/' + id)
export const createStage = data => request('', 'POST', data)
export const updateStage = (id, data) => request('/' + id, 'PATCH', data)
export const deleteStage = id => request('/' + id, 'DELETE')
