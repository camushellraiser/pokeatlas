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


## Juegos y voces en la versión 1.6

Cada juego tiene 24 niveles en cuatro dificultades. El memorama incluye 3, 4, 6 u 8 parejas. Los otros juegos proponen 3, 5, 7 u 8 retos por nivel. El progreso se guarda por perfil en este dispositivo. Puedes agregar dibujos transparentes en PNG o WebP nombrados por número de Pokédex o nombre de especie. Los dibujos quedan en IndexedDB y no forman parte de la copia del álbum.

## Fichas y pronunciación

Toca la ilustración para verla a pantalla completa. Cierra el visor con la X o Escape para regresar a la ficha. Se mantiene la forma y la variante shiny seleccionada.

Sonido reproduce el grito de la especie. Español e Inglés reproducen grabaciones de Pokédex 3D Pro para las especies 001 a 649. Los dos paquetes aportados contienen 727 grabaciones por idioma, incluidas las formas que se eligen desde el selector de voz. Los archivos se agrupan en 13 bancos de MP3 bajo voices/ y se cargan al abrir las fichas correspondientes. Los bancos se distribuyen junto con su índice en index.html. Las grabaciones pertenecen a sus respectivos titulares.

Fuentes de los paquetes aportados · [Español](https://sounds.spriters-resource.com/3ds/pokedex3dpro/asset/401902/) · [Inglés](https://sounds.spriters-resource.com/3ds/pokedex3dpro/asset/401872/)
