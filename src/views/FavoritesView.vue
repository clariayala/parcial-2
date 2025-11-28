<template>
  <div>
    <h1 class="text-h5 text-sm-h4 mb-4">Mis favoritos</h1>

    <v-row v-if="!favorites.length">
      <v-col cols="12" class="text-center">
        Aún no agregaste películas a favoritos.
      </v-col>
    </v-row>

    <v-row v-else>
      <v-col
        v-for="movie in favorites"
        :key="movie.id"
        cols="6"
        sm="4"
        md="3"
      >
        <v-card
          class="mb-4"
          elevation="4"
          hover
          @click="goToDetails(movie.id)"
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
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { loadFavorites } from '../services/favorites'
import { IMAGE_BASE_URL } from '../services/moviesApi'

export default {
  name: 'FavoritesView',
  data() {
    return {
      favorites: loadFavorites(),
    }
  },
  methods: {
    posterUrl(path) {
      return path ? `${IMAGE_BASE_URL}${path}` : ''
    },
    goToDetails(id) {
      this.$router.push({ name: 'movie-details', params: { id } })
    },
  },
  activated() {
    this.favorites = loadFavorites()
  },
  mounted() {
    this.favorites = loadFavorites()
  },
}
</script>
