<template>
  <v-app theme="dark">
    <v-app-bar color="deep-purple-accent-4" density="comfortable">
      <v-app-bar-title>🎬 Movies App</v-app-bar-title>

      <v-spacer></v-spacer>

      <v-btn
        variant="text"
        :to="{ name: 'home' }"
        prepend-icon="mdi-home"
      >
        Inicio
      </v-btn>

      <v-btn
        variant="text"
        :to="{ name: 'favorites' }"
        prepend-icon="mdi-heart"
      >
        Favoritos
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container class="py-6">
        <transition name="fade" mode="out-in">
          <router-view v-slot="{ Component }">
            <component
              :is="Component"
              class="animate__animated animate__fadeIn"
            />
          </router-view>
        </transition>
      </v-container>
    </v-main>

    <v-bottom-navigation
      height="64"
      class="d-sm-none"
      bg-color="deep-purple-accent-4"
      grow
    >
      <v-btn :to="{ name: 'home' }" icon>
        <v-icon>mdi-home</v-icon>
      </v-btn>
      <v-btn :to="{ name: 'favorites' }" icon>
        <v-icon>mdi-heart</v-icon>
      </v-btn>
    </v-bottom-navigation>
  </v-app>
</template>

<script>
export default {
  name: 'App',
}
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
