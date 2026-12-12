// Página principal que organiza el formulario y el listado de publicaciones.

import FormularioPublicacion from "@/components/FormularioPublicacion";
import GetComponnt from "@/components/GetComponnt";

export default function Home() {
  return (
    <>
      <main>
        <header>
          <h1>Gestión de publicaciones</h1>
        </header>

        {/* El formulario permite crear una publicación mediante POST. */}
        <section aria-labelledby="titulo-formulario">
          <FormularioPublicacion />
        </section>

        {/* El listado obtiene las publicaciones mediante GET y muestra sus acciones CRUD. */}
        <section aria-labelledby="titulo-listado">
          <GetComponnt />
        </section>
      </main>
    </>
  );
}
