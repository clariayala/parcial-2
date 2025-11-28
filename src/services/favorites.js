const STORAGE_KEY = 'peliculas_favoritas'

export function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    console.error('Error leyendo favoritos', e)
    return []
  }
}

export function saveFavorites(favs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favs))
  } catch (e) {
    console.error('Error guardando favoritos', e)
  }
}

export function toggleFavorite(movie) {
  const favs = loadFavorites()
  const exists = favs.find((m) => m.id === movie.id)

  let updated
  if (exists) {
    updated = favs.filter((m) => m.id !== movie.id)
  } else {
    const simplified = {
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
    }
    updated = [...favs, simplified]
  }

  saveFavorites(updated)
  return updated
}

export function isFavorite(id) {
  const favs = loadFavorites()
  return favs.some((m) => m.id === id)
}
