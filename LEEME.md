# Catálogo Novafit Merch

| Archivo | Para qué |
|---|---|
| `index.html` | La página del catálogo |
| `productos.js` | Productos, precios, colores, códigos y el WhatsApp de Novafit (`whatsappNovafit`) |
| `stock.js` | Tallas con stock real. **Lo genera solo** `actualizar_stock.py`, no editar |
| `actualizar_stock.py` | Consulta andeslandoutdoor.cl por código y regenera `stock.js` |
| `.github/workflows/stock.yml` | Corre la actualización a las 8:00 y 20:00 (hora de Chile) en GitHub |

## Actualizar el stock a mano
```
python3 actualizar_stock.py
```

## Antes de recibir pedidos
1. El primer pedido que se envíe hace que FormSubmit mande un correo de **activación** a novafitpm@gmail.com. Hay que abrirlo y tocar "Activate Form". Desde ahí llegan todos los pedidos.
2. Poner el número de WhatsApp de Novafit en `productos.js` → `whatsappNovafit` (ej: `56912345678`). Así el cliente envía su pedido a ese chat y le queda la copia en su WhatsApp.

## Publicar con actualización automática (GitHub Pages)
1. Crear un repositorio en GitHub y subir esta carpeta completa.
2. Settings → Pages → "Deploy from a branch" → `main` / root.
3. Settings → Actions → General → Workflow permissions → "Read and write".
4. Listo: cada día a las 8:00 y 20:00 GitHub consulta Andesland, actualiza `stock.js` y la página se republica sola. En la pestaña Actions puedes correrlo a mano con "Run workflow".
