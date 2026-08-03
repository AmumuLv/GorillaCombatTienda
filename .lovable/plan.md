# Gorilla Combat — Academia y Tienda Deportiva

Sitio web premium (negro / blanco / rojo) con dos líneas de negocio: academia de deportes de combate y tienda online. Todo el contenido en español.

## Estructura de páginas

- `/` Inicio: barra superior ("Especialistas en Boxeo, Muay Thai, MMA y Jiu-Jitsu desde el 2010"), header con navegación y carrito, hero con imagen de entrenamiento + frase inspiradora y botones "Comprar Ahora" / "Únete a Gorilla Combat", disciplinas destacadas, productos destacados, promociones, contadores animados, galería resumida, CTA final, footer.
- `/nosotros` Historia, misión, visión, valores, por qué elegirnos.
- `/planes` Boxeo, MMA, Muay Thai, Jiu-Jitsu: descripción, beneficios, horarios, nivel, precio, botón "Inscribirme" (abre formulario de inscripción).
- `/tienda` Catálogo con buscador, filtros por categoría (Boxeo, MMA, Jiu-Jitsu, Ropa Gorilla Combat) y subcategorías, orden por precio. Cada tarjeta: imagen, nombre, precio, descripción corta, stock y "Agregar al carrito".
- `/promociones` Ofertas, descuentos y combos.
- `/galeria` Galería tipo mosaico: entrenamientos, competencias, academia, productos, comunidad.
- `/blog` Listado de artículos (consejos, técnicas, nutrición, eventos, torneos, lanzamientos) y `/blog/$slug` para el detalle.
- `/faq` Acordeón: inscripciones, compras, envíos, garantías, métodos de pago.
- `/contacto` Formulario (nombre, correo, teléfono, mensaje) validado, datos de contacto, redes sociales.
- `/ubicacion` Dirección, mapa embebido, horarios de atención, botón "Cómo llegar".
- `/privacidad` y `/terminos`.

## Carrito

Carrito lateral (drawer) moderno: agregar, cambiar cantidad, eliminar, subtotal, y botón de checkout que abre un resumen con envío por WhatsApp. Persiste en el navegador (localStorage). Sin pasarela de pago en esta primera versión.

## Diseño

- Paleta: negro profundo, blanco puro, rojo Gorilla como acento; todo definido como tokens semánticos en `src/styles.css` (oklch).
- Tipografía deportiva: titulares condensados en mayúsculas + cuerpo sans limpio, cargados por `<link>` en el root.
- Tarjetas con bordes definidos, hover elegante (elevación, zoom sutil de imagen, subrayado rojo), animaciones de entrada suaves, contadores animados al hacer scroll, mucho espacio en blanco/negro.
- Totalmente responsive, menú móvil, carrito accesible desde cualquier página.

## Detalles técnicos

- Rutas TanStack Router en `src/routes/`, cada una con su propio `head()` (título, descripción, og).
- Datos de productos, planes, promociones, galería y blog en módulos tipados bajo `src/data/`.
- Estado del carrito con un context provider en el root + persistencia en localStorage (lectura tras hidratación).
- Imágenes generadas para hero, disciplinas, productos y galería, guardadas en `src/assets/`.
- Componentes shadcn existentes (sheet, accordion, dialog, input, select) y validación con zod en formularios.
- Sin backend: los formularios validan y muestran confirmación; se puede conectar Lovable Cloud después para guardar inscripciones, contactos y pedidos.
