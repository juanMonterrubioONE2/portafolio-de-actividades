//validar tu usario en git
const USUARIO_GITHUB = "juanMonterrubioONE2";

async function cargarPerfil() {
    try {
        const respuesta = await fetch(`https://api.github.com/users/${USUARIO_GITHUB}`);
        const datos = await respuesta.json();

        document.getElementById("foto-perfil").src = datos.avatar_url;
        document.getElementById("nombre").textContent = datos.name || datos.login;
        document.getElementById("bio").textContent = datos.bio || "Desarrollador web en formación";
        document.getElementById("ubicacion").textContent = datos.location ? `📍 ${datos.location}` : "";
        document.getElementById("enlace-github").href = datos.html_url;
    } catch (error) {
        console.error("Error al cargar perfil:", error);
        document.getElementById("nombre").textContent = "Error al cargar perfil";
    }
}

async function cargarProyectos() {
    try {
        const url = `https://api.github.com/users/${USUARIO_GITHUB}/repos?` +
                    `sort=updated` +          
                    `&direction=desc` +       
                    `&per_page=6` +         
                    `&type=owner`;           

        const respuesta = await fetch(url);
        const repos = await respuesta.json();

        const contenedor = document.getElementById("lista-proyectos");
        contenedor.innerHTML = "";

        if (repos.length === 0) {
            contenedor.innerHTML = "<p>No hay proyectos públicos todavía.</p>";
            return;
        }

        repos.forEach(repo => {
            const tarjeta = document.createElement("div");
            tarjeta.className = "tarjeta-proyecto";

            tarjeta.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "Sin descripción"}</p>
                <div class="info-extra">
                    <span> ${repo.stargazers_count || 0}</span>
                    <span>${new Date(repo.updated_at).toLocaleDateString('es-ES')}</span>
                </div>
                <a href="${repo.html_url}" target="_blank" class="boton">Ver en GitHub</a>
                ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="boton demo">Ver demo</a>` : ''}
            `;

            contenedor.appendChild(tarjeta);
        });
    } catch (error) {
        console.error("Error al cargar proyectos:", error);
        document.getElementById("lista-proyectos").innerHTML = "<p>No se pudieron cargar los proyectos</p>";
    }
}

async function cargarSeguidores() {
    try {
        const respuesta = await fetch(`https://api.github.com/users/${USUARIO_GITHUB}/followers?per_page=5`);
        const seguidores = await respuesta.json();

        const contenedor = document.getElementById("lista-seguidores");
        contenedor.innerHTML = "";

        seguidores.forEach(user => {
            const img = document.createElement("img");
            img.src = user.avatar_url;
            img.alt = user.login;
            img.title = user.login;
            img.className = "avatar-seguidor";
            contenedor.appendChild(img);
        });
    } catch (error) {
        console.error("Error al cargar seguidores:", error);
    }
}

cargarPerfil();
cargarProyectos();
cargarSeguidores();