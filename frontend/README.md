# frontend

Vue 3, Vuetify 3 and Vite. Needs Node 20.19 or later.

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run dev
```

### Compiles and minifies for production
```
npm run build
```
The build goes to `dist/`. `public/_redirects` sends every path to `index.html` on Netlify.

### Lints files
```
npm run lint
```

### Environment variables
These are read at build time, with their names unchanged from the Vue CLI setup:

- `VUE_APP_BACKEND_URL`: the filtos-backend URL
- `VUE_APP_FRONTEND_URL`: this app's URL (Spotify redirects back to `/home`)
- `VUE_APP_CLIENT_ID`: the Spotify app's client ID
- `VUE_APP_COOKIE_DOMAIN`: the domain of the backend's `_session` cookie, cleared on log out

### Customize configuration
See the [Vite configuration reference](https://vite.dev/config/).
