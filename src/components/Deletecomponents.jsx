//Deletecomponents.jsx

'use client';

// Botón que elimina una publicación usando el método DELETE.
export default function Deletecomponents({ publicacionId, alEliminar }) {
  async function eliminarPublicacion() {
    // Confirmación antes de ejecutar la operación.
    const confirmado = window.confirm('¿Seguro que deseas eliminar esta publicación?');
    if (!confirmado) return;

    try {
      const respuesta = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${publicacionId}`,
        {
          method: 'DELETE',
          cache: 'no-store',
        },
      );

      if (!respuesta.ok) {
        throw new Error('No se pudo eliminar la publicación');
      }

      // El callback elimina la fila también en la interfaz actual.
      if (alEliminar) alEliminar(publicacionId);
      window.dispatchEvent(new CustomEvent('publicaciones-actualizadas'));
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <>
      <button type="button" onClick={eliminarPublicacion}>
        Eliminar
      </button>
    </>
  );
}