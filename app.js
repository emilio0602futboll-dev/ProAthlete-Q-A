const botonPublicar = document.getElementById('btn-principal');
const muro = document.querySelector('.muro');

let preguntasGuardadas = JSON.parse(localStorage.getItem('preguntas_foro')) || [];

function renderizarMuro(filtro = 'Todas') {
    muro.innerHTML = '';
    
    preguntasGuardadas.forEach(function(p, index) {
        if (filtro !== 'Todas' && p.categoria !== filtro) return;

        const nuevaPregunta = document.createElement('article');
        nuevaPregunta.classList.add('post');
        nuevaPregunta.innerHTML = `
            <div class="usuario"><span class="categoria-badge">${p.categoria}</span></div>
            <h4>${p.titulo}</h4>
            <p>${p.detalles}</p>
            <div class="lista-respuestas">
                ${p.respuestas.map((r, rIndex) => `
                    <div class="respuesta-item">
                        <p>${r.texto}</p>
                        <button class="btn-votar" onclick="votarRespuesta(${index}, ${rIndex})">👍 Útil (${r.votos})</button>
                    </div>
                `).join('')}
            </div>
            <div class="interaccion">
                <div class="formulario-respuesta" style="display: none;">
                    <textarea placeholder="Tu consejo experto..."></textarea>
                    <button class="btn-enviar-resp" data-index="${index}">Enviar</button>
                </div>
                <button class="btn-responder">Responder</button>
            </div>
        `;
        muro.prepend(nuevaPregunta);
    });
}

function filtrar(cat) { renderizarMuro(cat); }

function votarRespuesta(pIndex, rIndex) {
    preguntasGuardadas[pIndex].respuestas[rIndex].votos += 1;
    localStorage.setItem('preguntas_foro', JSON.stringify(preguntasGuardadas));
    renderizarMuro();
}

botonPublicar.addEventListener('click', function() {
    const t = document.querySelector('.input-titulo');
    const d = document.querySelector('.crear-post textarea');
    const c = document.querySelector('.input-categoria');
    
    preguntasGuardadas.push({ titulo: t.value, detalles: d.value, categoria: c.value, respuestas: [] });
    localStorage.setItem('preguntas_foro', JSON.stringify(preguntasGuardadas));
    renderizarMuro();
    t.value = ''; d.value = '';
});

muro.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-responder')) {
        const f = e.target.parentElement.querySelector('.formulario-respuesta');
        f.style.display = f.style.display === 'none' ? 'block' : 'none';
    }
    if (e.target.classList.contains('btn-enviar-resp')) {
        const index = e.target.getAttribute('data-index');
        const txt = e.target.parentElement.querySelector('textarea').value;
        preguntasGuardadas[index].respuestas.push({ texto: txt, votos: 0 });
        localStorage.setItem('preguntas_foro', JSON.stringify(preguntasGuardadas));
        renderizarMuro();
    }
});

renderizarMuro();