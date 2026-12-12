//Postdocumento.jsx

'use client';

import { useState } from 'react';

// Componente encargado de enviar una publicación nueva al endpoint /posts.
export default function Postdocumento({ alGuardar }) {
  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  async function guardarPublicacion(evento) {
    evento.preventDefault();
    setGuardando(true);
    setMensaje('');

    try {
      // POST crea una publicación simulada en JSONPlaceholder.
      const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: titulo,
          body: contenido,
          userId: 1,
        }),
      });

      if (!respuesta.ok) {
        throw new Error('No se pudo guardar la publicación');
      }

      const publicacionCreada = await respuesta.json();

      // Limpia el formulario y avisa a la tabla que debe actualizarse.
      setTitulo('');
      setContenido('');
      setMensaje(`Publicación guardada con ID ${publicacionCreada.id}.`);
      window.dispatchEvent(new CustomEvent('publicaciones-actualizadas'));
      if (alGuardar) alGuardar(publicacionCreada);
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <>
      <h2 id="titulo-formulario">Nueva publicación</h2>
      <form onSubmit={guardarPublicacion}>
        <label htmlFor="titulo-publicacion">Título</label>
        <input
          id="titulo-publicacion"
          type="text"
          value={titulo}
          onChange={(evento) => setTitulo(evento.target.value)}
          required
        />

        <label htmlFor="contenido-publicacion">Contenido</label>
        <textarea
          id="contenido-publicacion"
          value={contenido}
          onChange={(evento) => setContenido(evento.target.value)}
          required
        />

        <button type="submit" disabled={guardando}>
          {guardando ? 'Guardando...' : 'Guardar'}
        </button>
        {mensaje && <p role="status">{mensaje}</p>}
      </form>
    </>
  );
}