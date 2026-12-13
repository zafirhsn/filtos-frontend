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
        min-width="350px"
      >
        <v-toolbar
          :color=css.dark
          height="40"
          flat
        >
        </v-toolbar>

        <v-card-text class="pt-8">
          <v-alert id="copy"
            type="error"
          >
            {{errorMessage}}
          </v-alert>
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
import { deleteDB } from 'idb';

export default {
  props: {
    errorMessage: String
  },
  data() {
    return {
      overlay: true
    }
  },
  methods: {
    closeOverlay() {

      let close = async () => {
        localStorage.clear();
        document.cookie=`_session=;max-age=0;domain=${import.meta.env.VUE_APP_COOKIE_DOMAIN}`
        this.overlay = false;
      }

      close().then(()=> {
        this.$router.push('/');
      })

    }
  }
}
</script>

<style lang="scss" scoped>
  #root-container {
    font-family: 'Mulish', sans-serif;
  }

  #copy {
    font-size: 0.9rem;
  }

</style>