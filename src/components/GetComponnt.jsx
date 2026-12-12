//GetComponnt.jsx

'use client';

import { useEffect, useState } from 'react';
import Deletecomponents from './Deletecomponents';
import Editcomponents from './Editcomponents';

// Componente que lista publicaciones y refresca la tabla después de cambios CRUD.
export default function GetComponnt() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  async function cargarPublicaciones() {
    setCargando(true);
    setError('');

    try {
      // GET usa no-store para evitar datos viejos en caché.
      const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts', {
        cache: 'no-store',
      });

      if (!respuesta.ok) {
        throw new Error('No se pudieron cargar las publicaciones');
      }

      const datos = await respuesta.json();
      setPublicaciones(datos);
    } catch (errorCargado) {
      setError(errorCargado.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    // Se inicia en el siguiente ciclo para evitar cambios de estado sincronicos en el efecto.
    const temporizador = window.setTimeout(cargarPublicaciones, 0);

    // Cada operación CRUD puede enviar este evento para refrescar el listado.
    window.addEventListener('publicaciones-actualizadas', cargarPublicaciones);
    return () => {
      window.clearTimeout(temporizador);
      window.removeEventListener('publicaciones-actualizadas', cargarPublicaciones);
    };
  }, []);

  function actualizarPublicacion(publicacionActualizada) {
    setPublicaciones((publicacionesActuales) =>
      publicacionesActuales.map((publicacion) =>
        publicacion.id === publicacionActualizada.id
          ? publicacionActualizada
          : publicacion,
      ),
    );
  }

  function quitarPublicacion(publicacionId) {
    setPublicaciones((publicacionesActuales) =>
      publicacionesActuales.filter(
        (publicacion) => publicacion.id !== publicacionId,
      ),
    );
  }

  return (
    <>
      <h2 id="titulo-listado">Listado de publicaciones</h2>

      {cargando && <p>Cargando publicaciones...</p>}
      {error && <p role="alert">{error}</p>}

      {!cargando && !error && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Contenido</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {publicaciones.map((publicacion) => (
              <tr key={publicacion.id}>
                <td>{publicacion.id}</td>
                <td>{publicacion.title}</td>
                <td>{publicacion.body}</td>
                <td>
                  <Editcomponents
                    publicacion={publicacion}
                    alEditar={actualizarPublicacion}
                  />
                  <Deletecomponents
                    publicacionId={publicacion.id}
                    alEliminar={quitarPublicacion}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}