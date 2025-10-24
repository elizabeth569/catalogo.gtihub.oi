const productos = [
    {
        nombre: '🌸 Mochila de Hello Kitty blanca',
        descripcion: 'Súper adorable y espaciosa 🐱✨, perfecta para llevar tus cosas.',
        precio: 480.99,
        Imagen: 'mochilahello.jpeg'
    },
    {
        nombre: '🎀 Mochila con moño gris',
        descripcion: 'Elegante y práctica, combina con todo 💼💖. Ideal para clases o salidas casuales.',
        precio: 380.99,
        Imagen: 'mochilademoño.jpeg'
    },
    {
        nombre: '🌟 Proyector de estrellas',
        descripcion: 'Crea un cielo mágico en tu habitación 🌙💫. Ideal para noches relajantes o románticas.',
        precio: 120.00,
        Imagen: 'prodeluna.jpeg'
    },
    {
        nombre: '🌌 Proyector de galaxia',
        descripcion: 'Transforma tu espacio en un universo de colores 🪐✨. Perfecto para relajarte o decorar.',
        precio: 120.00,
        Imagen: 'progalaxia.jpeg'
    },
    {
        nombre: '🌹 Rosa de plástico',
        descripcion: 'Un detalle eterno para regalar o decorar 💕🌷. ¡Nunca se marchita!',
        precio: 80.00,
        Imagen: 'rosas.jpeg'
    },
    {
        nombre: '💡 Lámpara de tulipanes',
        descripcion: 'Ilumina tus noches con un toque floral 🌼✨. Dulce y encantadora.',
        precio: 220.00,
        Imagen: 'lamparatulipanes.jpeg'
    },
    {
        nombre: '💙 Mochila de Stitch',
        descripcion: 'Súper tierna y resistente 🐾💫. ¡Ideal para fans del personaje más travieso!',
        precio: 280.00,
        Imagen: 'mochiasti.jpeg'
    },
    {
        nombre: '🐰 Cartera de Bunny Poo',
        descripcion: 'Pequeña, linda y funcional 🎀✨. Perfecta para guardar tus moneditas con estilo.',
        precio: 100.00,
        Imagen: 'carteradebunni.jpeg'
    },
    {
        nombre: '🖊️ Bolígrafo de Hello Kitty',
        descripcion: 'Ideal para la escuela o la oficina.',
        precio: 80.00,
        Imagen: 'boligrafos.jpeg'
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    // Imagen
    const imagen = document.createElement('img');
    imagen.src = producto.Imagen;
    imagen.alt = producto.nombre;

    // Título
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    // Descripción
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    // Precio
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    // Botón
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    // Agregar los elementos a la tarjeta
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
