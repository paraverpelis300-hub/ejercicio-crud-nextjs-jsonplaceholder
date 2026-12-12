//Editcomponents.jsx

'use client';

// Botón que solicita los nuevos datos y actualiza una publicación con PUT.
export default function Editcomponents({ publicacion, alEditar }) {
  async function editarPublicacion() {
    // Prompt solicita un título nuevo, conservando el valor actual si se acepta vacío.
    const nuevoTitulo = window.prompt('Nuevo título:', publicacion.title);
    if (nuevoTitulo === null) return;

    const nuevoContenido = window.prompt('Nuevo contenido:', publicacion.body);
    if (nuevoContenido === null) return;

    try {
      const respuesta = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${publicacion.id}`,
        {
          method: 'PUT',
          cache: 'no-store',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: publicacion.id,
            title: nuevoTitulo,
            body: nuevoContenido,
            userId: publicacion.userId || 1,
          }),
        },
      );

      if (!respuesta.ok) {
        throw new Error('No se pudo actualizar la publicación');
      }

      const publicacionActualizada = await respuesta.json();
      if (alEditar) alEditar(publicacionActualizada);
      window.dispatchEvent(new CustomEvent('publicaciones-actualizadas'));
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <>
      <button type="button" onClick={editarPublicacion}>
        Editar
      </button>
    </>
  );
}