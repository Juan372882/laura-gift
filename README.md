# Laura Gift (React + Vite) - GitHub Pages

## Música
Copia tu archivo con el nombre exacto a:

`public/LAUCUMPLE.mp3`

## Ejecutar
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Publicar (recomendado)
Este proyecto incluye GitHub Actions en `.github/workflows/deploy.yml`.

1) En GitHub: Settings → Pages → Source: **GitHub Actions**
2) Push a `main`.

### Nota de autoplay
Los navegadores pueden bloquear el autoplay con sonido si no hay interacción del usuario. El sitio intenta reproducir automáticamente al finalizar el loader y, si el navegador lo bloquea, mostrará el botón **Activar sonido**.
