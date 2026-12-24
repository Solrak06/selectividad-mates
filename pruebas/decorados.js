// Banco de los decorados: abre pruebas/decorados.html con el servidor
PIEZAS.ids.forEach(i => { const d = document.createElement('div'); d.className = 'c'; d.style.setProperty('--k', PIEZAS.color(i)); d.innerHTML = `<b>${i}${DECO.ids.includes(i) ? '' : ' (falta)'}</b>${DECO(i)}${PIEZAS.pieza(i)}`; document.body.append(d); });
