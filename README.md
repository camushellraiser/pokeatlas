# PokéAtlas · AL

Abre https://camushellraiser.github.io/pokeatlas/ en Safari. Usa Ajustes → Renombrar perfil para elegir el nombre en cada dispositivo. Para instalar, selecciona Compartir → Añadir a pantalla de inicio.

En cada publicación cambia la versión de sw.js para que la app detecte cambios al volver al primer plano. El índice está integrado en index.html. El modo sin conexión conserva el índice, las 12 imágenes destacadas y los datos de la Pokédex. Las otras ilustraciones, precios, sonidos y el lector de fotos requieren internet.

## Álbum

Cada perfil guarda cantidades por expansión y número. Los acabados y las traducciones de una carta se cuentan juntos. Haz copias JSON desde Ajustes antes de borrar los datos de Safari, cambiar de dispositivo o activar la nube. La app instalada puede tener almacenamiento independiente de Safari.

## Sincronización opcional

1. En un proyecto Supabase dedicado ejecuta supabase.sql una sola vez y crea un usuario familiar de correo y contraseña desde Authentication. Usa una cuenta de adulto para ambos equipos.
2. En index.html busca la línea const project='',publicKey=''. Coloca dentro de las comillas la URL del proyecto y la clave pública publishable. Nunca publiques una contraseña ni una clave secreta o service_role.
3. Publica los cambios y aumenta la versión en sw.js. Conecta primero el equipo con tu colección en Ajustes. Revisa que el estado indique que está sincronizada. Entra con la misma cuenta en el segundo equipo. Ambos tendrán acceso de edición. Los dos perfiles son una sola copia familiar.
4. Si existen cambios simultáneos, guarda una copia antes de elegir qué versión conservar en Ajustes → Sincronizar ahora. No hay fusión automática. Desconectar deja una copia local. Usa solo dispositivos familiares.

## Fuentes y cobertura

Catálogo integrado a diciembre de 2026 de TCGdex (https://tcgdex.dev) y PokéAPI (https://pokeapi.co). Interfaz en español. Filtros por idioma según las fichas disponibles. Algunas cartas carecen de imagen. Las pistas de evolución pueden variar entre juegos y no enumeran todas las condiciones. La cámara intenta leer números como 173/165 con Tesseract.js y requiere confirmación manual. Si hay referencia de TCGplayer, puedes indicar pesos por dólar en Ajustes. No representa un precio de venta garantizado en México.

Proyecto familiar no oficial. Pokémon y sus ilustraciones pertenecen a sus respectivos titulares.
