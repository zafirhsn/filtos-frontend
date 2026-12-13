<template>
  <v-container fluid id="root-container">
    <v-overlay
      v-model="overlay"
      persistent
      class="align-center justify-center"
    >
      <v-card
        color="#fff"
        rounded
        max-width="450px"
        class="mx-4"
      >
        <v-toolbar
          :color=css.dark
          height="40"
          flat
        >
          <v-spacer></v-spacer>

          <v-btn
            icon
            @click="closeOverlay()"
          ><v-icon>
            mdi-close-circle
            </v-icon>
          </v-btn>
        </v-toolbar>

        <v-card-text>
          <span class="text-black" id="copy">More songs incoming! We were able to grab <strong>2,500</strong> of your songs, but still have a few more to load. Enjoy the app while we load the rest in the background.</span>
        </v-card-text>

        <v-card-actions class="justify-center">
          <v-btn
            color="success"
            variant="flat"
            @click="closeOverlay()"
          >
          Ok
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-overlay>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      overlay: true
    }
  },
  methods: {
    closeOverlay() {
      this.overlay = false;
    }
  }
}
</script>

<style  lang="scss" scoped>
  #root-container {
    font-family: 'Mulish', sans-serif;
  }

  #copy {
    font-size: 0.9rem;
  }

</style>