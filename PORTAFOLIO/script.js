const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

const listaEstudiosContainer = document.getElementById('lista-estudios');
const formEstudio = document.getElementById('form-estudio');
const reposContainer = document.getElementById('github-repos');

let listaEstudios = [];

const datosGuardados = localStorage.getItem('estudios');
if (datosGuardados) {
    listaEstudios = JSON.parse(datosGuardados);
} else {
    listaEstudios = [
        {
            titulo: "1º Grado Superior de DAW",
            centro: "IES Juan Bosco",
            anio: "En curso"
        }
    ];
    localStorage.setItem('estudios', JSON.stringify(listaEstudios));
}

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeToggleBtn.textContent = 'Sol';
    }
}

themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = 'Luna';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = 'Sol';
    }
});

function renderEstudios() {
    listaEstudiosContainer.innerHTML = '';
    
    listaEstudios.forEach(estudio => {
        const article = document.createElement('article');
        article.className = 'proyecto-card';
        
        const h3 = document.createElement('h3');
        h3.textContent = estudio.titulo;
        
        const pCentro = document.createElement('p');
        pCentro.innerHTML = `<strong>Centro:</strong> ${estudio.centro}`;
        
        const pAnio = document.createElement('p');
        pAnio.innerHTML = `<strong>Año:</strong> ${estudio.anio}`;
        
        article.appendChild(h3);
        article.appendChild(pCentro);
        article.appendChild(pAnio);
        
        listaEstudiosContainer.appendChild(article);
    });
}

formEstudio.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const tituloInput = document.getElementById('titulo-estudio');
    const centroInput = document.getElementById('centro-estudio');
    const anioInput = document.getElementById('anio-estudio');
    
    const nuevoEstudio = {
        titulo: tituloInput.value,
        centro: centroInput.value,
        anio: anioInput.value
    };
    
    listaEstudios.push(nuevoEstudio);
    localStorage.setItem('estudios', JSON.stringify(listaEstudios));
    
    renderEstudios();
    formEstudio.reset();
});

async function obtenerRepositoriosGitHub() {
    const usuario = 'floristeriapop-ai';
    const url = `https://github.com{usuario}/repos?sort=updated`;
    
    try {
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error('Error al conectar con la API');
        }
        const repositorios = await respuesta.json();
        renderizarRepositorios(repositorios);
    } catch (error) {
        reposContainer.innerHTML = '<p>No se pudieron cargar los proyectos de GitHub en este momento.</p>';
    }
}

function renderizarRepositorios(repositorios) {
    reposContainer.innerHTML = '';
    
    if (repositorios.length === 0) {
        reposContainer.innerHTML = '<p>No se encontraron repositorios públicos.</p>';
        return;
    }
    
    repositorios.forEach(repo => {
        const article = document.createElement('article');
        article.className = 'proyecto-card';
        
        const h3 = document.createElement('h3');
        h3.textContent = repo.name;
        
        const p = document.createElement('p');
        p.textContent = repo.description || 'Sin descripción disponible en este repositorio.';
        
        const a = document.createElement('a');
        a.href = repo.html_url;
        a.target = '_blank';
        a.textContent = 'Ver repositorio en GitHub';
        
        article.appendChild(h3);
        article.appendChild(p);
        article.appendChild(a);
        
        reposContainer.appendChild(article);
    });
}

renderEstudios();
obtenerRepositoriosGitHub();
