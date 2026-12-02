# Proyecto web de clase · Rabbit Hole — La Madriguera de Miru

Rabbit Hole es un proyecto web sobre el folclore de internet y los relatos paranormales. Miru, la guía de la Madriguera, presenta cinco secciones: Los Backrooms, Lugares malditos, Leyendas urbanas, Señales perdidas y Maldiciones. Las fichas enlazan a las fuentes cuando están disponibles y distinguen los hechos documentados de los testimonios y las leyendas.

## Ejecutar en local

```sh
npm ci
npm run dev
```

Para generar la versión de producción y probarla en local:

```sh
npm run build
npm run preview
```

## Organización del proyecto

- Vue y TypeScript para las páginas, los datos de las fichas y las interacciones.
- Vue Router con rutas anidadas en `src/router/index.ts`.
- Tailwind CSS para la distribución y los estilos comunes. El CSS propio se usa también en ornamentos, texturas y animaciones.
- Shadcn/ui y Lucide para los controles de paginación de Maldiciones y Señales perdidas.
- `useCarrusel` comparte la navegación entre las fotos de los Warren y la galería de Señales perdidas.
- `public` contiene las imágenes locales. Algunos audios, vídeos e imágenes se sirven desde fuentes externas y requieren conexión.
