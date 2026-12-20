# Modulo-3-Vetcare
# proyecto-vetcare-movil

Proyecto del módulo 3 basado en VetCare (clínica veterinaria): backend en Express con filtrado `GET` por querystring, URL configurable de Ngrok, servicio HTTP en Angular, persistencia de nombre de usuario con `ApplicationSettings` y gestión reactiva con Redux para "Leer ahora".

> **Nota:** Esta aplicación está enfocada exclusivamente en servicios, vacunas y cuidados veterinarios. No incluye módulos, configuraciones ni dependencias de hardware o modelos de dispositivos móviles.

## Estructura
- `backend/server.js`: endpoint `GET /services?q=...` con filtrado por querystring.
- `mobile-app/src/app/config/app.config.ts`: variable `NGROK_URL` para conectar con el API en Express.
- `mobile-app/src/app/services/vetcare.service.ts`: servicio de Angular que realiza la consulta HTTP.
- `mobile-app/src/app/services/settings.service.ts` y `pages/settings.component.ts`: lectura y guardado persistente del nombre de usuario.
- `mobile-app/src/app/pages/search-services.component.ts` y `pages/favorites.component.ts`: búsqueda, favoritos y acción "Leer ahora" hacia Redux.
- `mobile-app/src/app/store/vetcare.store.ts` y `pages/home.component.ts`: store de Redux y vista principal reactiva con selector.
