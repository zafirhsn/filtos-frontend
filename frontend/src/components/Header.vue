<template>
    <v-app-bar 
      scroll-behavior="elevate"
      height="82"
      :color=css.main
      class="mb-12"
      app
    >

    <!-- // ^ AVATAR -->
    <v-avatar
      class="elevation-5 ml-4"
      :image="profile.images"
      alt="Profile Pic"
    >
    </v-avatar>

    <span class="text-white ml-5 d-none d-sm-inline" id="display_name">{{profile.display_name}}</span>

      <v-spacer></v-spacer>
    <v-btn
      id="logout-button"
      variant="flat"
      class="text-white"
      :color="css.main"
      :loading="loading"
      @click="logout()"
    >
    Log out
    </v-btn>
    
  </v-app-bar>
</template>

<script>
import {deleteDB } from 'idb';

export default {
  data() {
    return {
      loading: false
    }
  },
  props: {
    profile: Object
  },
  methods: {
    logout() {
      let out = async () => {
        this.loading = true;
        localStorage.clear();
        deleteDB("library-store");
        document.cookie = `_session=;max-age=0;domain=${import.meta.env.VUE_APP_COOKIE_DOMAIN}`;
        this.loading = false;
        
        
      }
      out().then(()=> {
        this.$router.push('/')
      }).catch();

    }
  }
}
</script>

<style lang="scss" scoped>

#display_name {
  font-size: 1.3rem;
}

#logout-button {
  height: 100%;
}
  


</style>