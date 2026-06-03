const API_KEY = "07172b9a55e74c20362c881e7dbc5778";

const contenedor = document.getElementById("contenedorNoticias");

async function cargarNoticias() {

    contenedor.innerHTML = "<p>Cargando noticias...</p>";

    try {

        const respuesta = await fetch(
            `https://gnews.io/api/v4/top-headlines?category=general&lang=es&country=mx&max=10&apikey=${API_KEY}`
        );

        const datos = await respuesta.json();

        contenedor.innerHTML = "";

        datos.articles.forEach(noticia => {

            const tarjeta = document.createElement("div");
            tarjeta.classList.add("noticia");

            tarjeta.innerHTML = `
                <img src="${noticia.image || 'https://via.placeholder.com/300'}">
                <h2>${noticia.title}</h2>
                <p>${noticia.description || 'Sin descripción disponible'}</p>
                <a href="${noticia.url}" target="_blank">
                    Leer noticia completa
                </a>
            `;

            contenedor.appendChild(tarjeta);
        });

    } catch (error) {

        contenedor.innerHTML =
            "<p>Error al cargar las noticias.</p>";

        console.error(error);
    }
}

cargarNoticias();