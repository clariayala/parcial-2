<template>
  <div>
    <v-row class="mb-4" dense>
      <v-col cols="12" md="6">
        <v-text-field
          v-model="search"
          label="Buscar por título"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          clearable
        />
      </v-col>

      <v-col cols="12" md="4">
        <v-select
          v-model="selectedGenre"
          :items="genreItems"
          label="Filtrar por género"
          variant="outlined"
          clearable
        />
      </v-col>

      <v-col cols="12" md="2" class="d-flex align-center">
        <v-btn
          block
          color="deep-purple-accent-4"
          @click="loadPopular"
        >
          Populares
        </v-btn>
      </v-col>
    </v-row>

    <v-row v-if="loading">
      <v-col cols="12" class="text-center">
        <v-progress-circular indeterminate color="deep-purple-accent-4" />
      </v-col>
    </v-row>

    <v-row v-else-if="error">
      <v-col cols="12" class="text-center text-error">
        {{ error }}
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col
        v-for="movie in filteredMovies"
        :key="movie.id"
        cols="6"
        sm="4"
        md="3"
      >
        <v-card
          class="mb-4"
          @click="goToDetails(movie.id)"
          elevation="4"
          hover
        >
          <v-img
          :src="posterUrl(movie.poster_path)"
          height="300"
          contain
          class="rounded-lg bg-black"
        >

            <template #error>
              <div class="d-flex align-center justify-center fill-height">
                Sin imagen
              </div>
            </template>
          </v-img>

          <v-card-item>
            <v-card-title class="text-body-1 text-truncate">
              {{ movie.title }}
            </v-card-title>
            <v-card-subtitle>
              {{ movie.release_date ? movie.release_date.slice(0, 4) : '—' }}
            </v-card-subtitle>
          </v-card-item>

          <v-card-text class="py-1 d-flex align-center justify-space-between">
            <span class="text-caption">
              ⭐ {{ movie.vote_average.toFixed(1) }}
            </span>
            <v-btn
              icon
              variant="text"
              @click.stop="toggleFav(movie)"
            >
              <v-icon :color="isFav(movie.id) ? 'pink-accent-2' : 'grey'">
                {{ isFav(movie.id) ? 'mdi-heart' : 'mdi-heart-outline' }}
              </v-icon>
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col
        v-if="!filteredMovies.length && !loading && !error"
        cols="12"
      >
        <p class="text-center">No se encontraron películas.</p>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import {
  getPopularMovies,
  searchMovies,
  getGenres,
  IMAGE_BASE_URL,
} from '../services/moviesApi'
import {
  loadFavorites,
  toggleFavorite,
  isFavorite,
} from '../services/favorites'

export default {
  name: 'HomeView',
  data() {
    return {
      movies: [],
      genres: [],
      search: '',
      selectedGenre: null,
      favorites: loadFavorites(),
      loading: false,
      error: '',
    }
  },
  computed: {
    genreItems() {
      return this.genres.map((g) => ({
        title: g.name,
        value: g.id,
      }))
    },
    filteredMovies() {
      let list = [...this.movies]

      if (this.search) {
        const q = this.search.toLowerCase()
        list = list.filter((m) => m.title.toLowerCase().includes(q))
      }

      if (this.selectedGenre) {
        list = list.filter((m) =>
          (m.genre_ids || []).includes(this.selectedGenre),
        )
      }

      return list.sort((a, b) => b.popularity - a.popularity)
    },
  },
  methods: {
    posterUrl(path) {
      return path ? `${IMAGE_BASE_URL}${path}` : ''
    },
    async loadPopular() {
      this.loading = true
      this.error = ''
      try {
        this.movies = await getPopularMovies()
        if (!this.genres.length) {
          this.genres = await getGenres()
        }
      } catch (e) {
        console.error(e)
        this.error = 'Hubo un problema al cargar las películas.'
      } finally {
        this.loading = false
      }
    },
    async searchMoviesHandler() {
      if (!this.search) {
        this.loadPopular()
        return
      }
      this.loading = true
      this.error = ''
      try {
        this.movies = await searchMovies(this.search)
      } catch (e) {
        console.error(e)
        this.error = 'No se pudieron buscar películas.'
      } finally {
        this.loading = false
      }
    },
    goToDetails(id) {
      this.$router.push({ name: 'movie-details', params: { id } })
    },
    toggleFav(movie) {
      this.favorites = toggleFavorite(movie)
    },
    isFav(id) {
      return isFavorite(id)
    },
  },
  watch: {
    search: 'searchMoviesHandler',
  },
  mounted() {
    this.loadPopular()
  },
}
</script>
