const API_BASE_URL = 'https://api.themoviedb.org/3'
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

const authHeader = () => ({
  Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  accept: 'application/json',
})

export async function getPopularMovies() {
  const res = await fetch(`${API_BASE_URL}/movie/popular?language=es-ES`, {
    headers: authHeader(),
  })
  const data = await res.json()
  return data.results || []
}

export async function searchMovies(query) {
  if (!query) return []
  const res = await fetch(
    `${API_BASE_URL}/search/movie?query=${encodeURIComponent(
      query,
    )}&language=es-ES`,
    {
      headers: authHeader(),
    },
  )
  const data = await res.json()
  return data.results || []
}

export async function getGenres() {
  const res = await fetch(
    `${API_BASE_URL}/genre/movie/list?language=es-ES`,
    { headers: authHeader() },
  )
  const data = await res.json()
  return data.genres || []
}

export async function getMovieDetails(id) {
  const res = await fetch(
    `${API_BASE_URL}/movie/${id}?language=es-ES&append_to_response=credits`,
    { headers: authHeader() },
  )
  return await res.json()
}
