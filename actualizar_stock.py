#!/usr/bin/env python3
"""
Actualiza las tallas disponibles del catálogo Novafit consultando
andeslandoutdoor.cl (tienda Shopify) por el código de cada producto.

Genera stock.js, que la página carga para mostrar las tallas con stock.
Uso:  python3 actualizar_stock.py
Solo usa la librería estándar de Python.
"""
import json, re, sys, time, urllib.request
from datetime import datetime
from zoneinfo import ZoneInfo
from pathlib import Path

TIENDA = "https://andeslandoutdoor.cl"
AQUI = Path(__file__).resolve().parent
UA = "Mozilla/5.0 (NovafitCatalogo stock-check)"


def bajar_productos():
    productos, pagina = [], 1
    while True:
        url = f"{TIENDA}/products.json?limit=250&page={pagina}"
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
        for intento in range(3):
            try:
                with urllib.request.urlopen(req, timeout=30) as r:
                    lote = json.load(r)["products"]
                break
            except Exception as e:  # reintenta ante cortes de red
                if intento == 2:
                    raise
                time.sleep(5)
        if not lote:
            return productos
        productos += lote
        pagina += 1
        if pagina > 40:
            return productos


def codigos_del_catalogo():
    """Lee productos.js y devuelve [(codigo_catalogo, codigo_busqueda)]."""
    txt = (AQUI / "productos.js").read_text(encoding="utf-8")
    pares = []
    for linea in txt.splitlines():
        c = re.search(r'codigo:\s*"([^"]+)"', linea)
        if not c:
            continue
        b = re.search(r'buscar:\s*"([^"]+)"', linea)
        pares.append((c.group(1), (b or c).group(1)))
    return pares


def main():
    productos = bajar_productos()
    if len(productos) < 20:
        sys.exit(f"Solo llegaron {len(productos)} productos: no se toca stock.js")

    variantes = [(p, v) for p in productos for v in p["variants"]]
    stock, faltan = {}, []
    for codigo, buscar in codigos_del_catalogo():
        clave = buscar
        if clave in stock:
            continue
        hit = next(((p, v) for p, v in variantes if (v.get("sku") or "").upper().startswith(buscar.upper())), None)
        if not hit:
            faltan.append(buscar)
            continue
        prod, v0 = hit
        color = v0.get("option1")
        # todas las tallas de ese producto en ese color, en el orden de la tienda
        mismas = [v for v in prod["variants"] if v.get("option1") == color]
        tallas = [(v.get("option2") or v.get("title")) for v in mismas]
        tallas = ["Única" if t and t.lower().startswith("talla") else t for t in tallas]
        stock[clave] = {
            "producto": prod["title"],
            "color": color,
            "tallas": tallas,
            "disponibles": [t for t, v in zip(tallas, mismas) if v.get("available")],
        }

    chile = ZoneInfo("America/Santiago")
    datos = {
        "actualizado": datetime.now(chile).strftime("%Y-%m-%d %H:%M"),
        "fuente": TIENDA,
        "stock": stock,
    }
    salida = "/* Generado por actualizar_stock.py — no editar a mano */\n"
    salida += "window.NOVAFIT_STOCK = " + json.dumps(datos, ensure_ascii=False, indent=1) + ";\n"
    (AQUI / "stock.js").write_text(salida, encoding="utf-8")

    print(f"stock.js actualizado ({datos['actualizado']}) · {len(stock)} colores")
    for k, s in stock.items():
        print(f"  {k:22} {s['color']:10} {' '.join(s['disponibles']) or 'AGOTADO'}")
    if faltan:
        print("No encontrados en Andesland (se usa el respaldo de productos.js):", ", ".join(faltan))


if __name__ == "__main__":
    main()
