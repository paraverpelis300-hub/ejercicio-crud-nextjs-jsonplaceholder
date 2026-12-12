//FormularioPublicacion.jsx

'use client';

import Postdocumento from './Postdocumento';

// Este componente reutiliza el formulario POST separado en Postdocumento.
export default function FormularioPublicacion() {
  return (
    <>
      <article>
        <Postdocumento />
      </article>
    </>
  );
}