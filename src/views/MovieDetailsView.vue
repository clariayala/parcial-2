<template>
  <div v-if="loading" class="text-center">
    <v-progress-circular indeterminate color="deep-purple-accent-4" />
  </div>

  <div v-else-if="error" class="text-center text-error">
    {{ error }}
  </div>

  <div v-else-if="movie">
    <v-row>
      <v-col cols="12" md="4" class="mb-4">
        <v-img
          :src="posterUrl(movie.poster_path)"
          height="420"
          contain
          class="rounded-lg"
        >
          <template #error>
            <div class="d-flex align-center justify-center fill-height">
              Sin imagen
            </div>
          </template>
        </v-img>
      </v-col>

      <v-col cols="12" md="8">
        <h1 class="text-h5 text-sm-h4 mb-2">
          {{ movie.title }}
        </h1>
        <p class="text-subtitle-1 mb-2">
          {{ movie.release_date ? movie.release_date.slice(0, 4) : '—' }}
          · ⭐ {{ movie.vote_average?.toFixed(1) }}
        </p>
        <p class="mb-4">
          {{ movie.overview || 'Sin descripción disponible.' }}
        </p>

        <p class="mb-2">
          <strong>Géneros:</strong>
          <span v-if="movie.genres?.length">
            {{ movie.genres.map((g) => g.name).join(', ') }}
          </span>
          <span v-else>Sin datos</span>
        </p>

        <p class="mb-6">
          <strong>Duración:</strong>
          {{ movie.runtime ? movie.runtime + ' min' : 'Sin datos' }}
        </p>

        <v-btn
          color="deep-purple-accent-4"
          class="mb-4"
          prepend-icon="mdi-heart"
          @click="toggleFav(movie)"
        >
          {{ isFav(movie.id) ? 'Quitar de favoritos' : 'Agregar a favoritos' }}
        </v-btn>

        <v-btn variant="text" @click="$router.back()">
          Volver
        </v-btn>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { getMovieDetails, IMAGE_BASE_URL } from '../services/moviesApi'
import { toggleFavorite, isFavorite } from '../services/favorites'

export default {
  name: 'MovieDetailsView',
  props: {
    id: {
      type: String,
      required: false,
    },
  },
  data() {
    return {
      movie: null,
      loading: false,
      error: '',
    }
  },
  methods: {
    posterUrl(path) {
      return path ? `${IMAGE_BASE_URL}${path}` : ''
    },
    async loadMovie() {
      this.loading = true
      this.error = ''
      try {
        const movieId = this.$route.params.id || this.id
        this.movie = await getMovieDetails(movieId)
      } catch (e) {
        console.error(e)
        this.error = 'No se pudo cargar la película.'
      } finally {
        this.loading = false
      }
    },
    toggleFav(movie) {
      toggleFavorite(movie)
      this.movie = { ...this.movie }
    },
    isFav(id) {
      return isFavorite(id)
    },
  },
  mounted() {
    this.loadMovie()
  },
}
</script>
