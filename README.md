# PokéAtlas · AL

## PokéAtlas 4.1.3

El Pokémon del día utiliza una copia alojada en el sitio. Las fichas de las 1,025 especies tienen el mismo respaldo para su color normal. Las ilustraciones provienen de [PokéAPI/sprites](https://github.com/PokeAPI/sprites/tree/master/sprites/pokemon/other/official-artwork), en WebP de 475 × 475. Se descargan por grupos de 25 bajo demanda. Las formas especiales y Shiny conservan fuentes externas. Si fallan todas las fuentes se puede reintentar. La aplicación vuelve a intentar cargar las imágenes pendientes al recuperar la conexión.

## PokéAtlas 4.1.2

Mi álbum abre con En álbum seleccionado. Escanear acepta fotos de la carta completa o del número. Compara el nombre y el número con el catálogo, y pide confirmar la edición antes de guardar. Los números sin diagonal requieren coincidencia de nombre. Los reflejos, la tipografía y el encuadre pueden limitar la lectura.

La foto se procesa en el dispositivo. La primera lectura requiere conexión para cargar los archivos de ocr/ desde este sitio (Tesseract.js y tesseract.js-core 5.1.1, @tesseract.js-data/eng 1.0.0, modelo 4.0.0_best_int). Consulta la licencia Apache 2.0 y los avisos de terceros en ocr/.

## PokéAtlas 4.1.1

En pantallas de hasta 720 px, Explorar se divide en Descubrir, Investigación y Regiones. Investigación reúne ocho accesos, incluidos Descubiertos y Pendientes. Regiones muestra el avance por generación y un acceso al mapa. En pantallas más amplias las secciones siguen visibles en una sola página.

## PokéAtlas 4.1

Inicio → Pregúntale a la Pokédex ofrece preguntas sobre curiosidades, tipos, estadísticas y récords. En cada ficha, el botón de preguntas abre sugerencias sobre esa especie. Prueba «¿Cuánto pesa Pikachu?» y después «¿Y cuánto mide?».

Las respuestas se calculan con reglas y datos incluidos en la app. El buscador admite algunos errores ortográficos y funciona en el idioma de la interfaz. El dictado depende del teclado del dispositivo. No requiere clave de IA ni facturación por consulta.

## PokéAtlas 4.0.1

Inicio y Explorar → Anatomía abre las 25 especies con puntos interactivos. Busca por nombre o número, elige una ilustración y usa las flechas para cambiar de especie. El botón Anatomía de una ficha abre directamente esa especie. En las fichas y en Anatomía, la imagen principal se carga de inmediato y sin filtros de sombra.

## PokéAtlas 4.0

- En Inicio y Explorar encontrarás el mapa ilustrativo, la anatomía interactiva y las insignias. Las posiciones de las regiones son esquemáticas. Los grupos se basan en la generación de introducción. [Referencia de localidades iniciales](https://bulbapedia.bulbagarden.net/wiki/Hometown).
- En Ajustes o en una ficha puedes activar Aprender en dos idiomas. Las observaciones proceden de entradas de videojuegos de [PokéAPI](https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv) con versiones en español e inglés. Los temas se clasifican por palabras clave. Hay 25 fichas de anatomía con puntos interactivos sobre el arte de la forma base.
- En Evoluciones puedes seleccionar una ruta. Los requisitos varían según el juego. En Comparar puedes ordenar por peso o altura. La columna mide la altura y la ilustración conserva sus proporciones originales.
- Los rangos dependen de las especies vistas. Las insignias, los récords de los retos y el progreso del cuaderno se calculan o se guardan localmente por perfil. No forman parte de la sincronización del álbum.

## PokéAtlas 3.1

En Ajustes → Idioma de la aplicación elige Español o English. La preferencia se guarda en el dispositivo. Las dos versiones comparten perfiles, progreso, equipos y álbum. La ficha separa el sonido del Pokémon de la pronunciación de su nombre en ambos idiomas cuando hay grabaciones disponibles.

Al publicar cambios de interfaz, actualiza tanto `index.html` como `english.html` y la versión de `sw.js`.

Abre https://camushellraiser.github.io/pokeatlas/ en Safari. Usa Entrenador → Editar para elegir el nombre en cada dispositivo. Para instalar, selecciona Compartir → Añadir a pantalla de inicio.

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


## PokéAtlas 3.0

Explorar reúne la búsqueda por preguntas, el simulador de tipos, las gráficas interactivas, la comparación con animales, los mitos, los fósiles, las relaciones entre especies, la guía de episodios, la galería y el escáner visual. La sección Ficha enlaza a las vistas disponibles para esa especie.

Las preguntas se resuelven en el navegador mediante reglas y filtros. El escáner compara el color y la forma con las 1,025 ilustraciones de referencia. La foto se procesa localmente. Las coincidencias son sugerencias, especialmente si hay fondos complejos o poses diferentes.

En Juegos se admiten imágenes propias PNG y WebP transparentes, individuales o en ZIP estándar sin cifrar, nombradas por número o especie. Se encuadran y guardan en el navegador. Para usar solo la colección personalizada hacen falta suficientes imágenes distintas para el nivel elegido.

Datos y referencias

- [PokéAPI](https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv) y [sprites](https://github.com/PokeAPI/sprites) para las observaciones en español, las imágenes y los atributos. Las etiquetas temáticas se asignan por palabras clave y pueden ser aproximadas.
- Bulbapedia, [debut en la serie](https://bulbapedia.bulbagarden.net/wiki/Pokemon_by_anime_debut), [mitos de Sinnoh](https://bulbapedia.bulbagarden.net/wiki/Sinnoh_myths) y [fósiles](https://bulbapedia.bulbagarden.net/wiki/Fossil). Los códigos identifican episodios de la serie y no incluyen todas las apariciones en películas o especiales.
- Las fotografías de animales enlazan a su archivo de Wikimedia Commons para consultar autor y licencia. Los parecidos son comparaciones visuales y no declaraciones de los diseñadores.

## PokéAtlas 2.0

La navegación prioriza la Pokédex. Cartas reúne colección, catálogo, escáner y álbum. Desde Inicio puedes entrar al museo, comparar hasta cuatro fichas, ver récords o descubrir una especie con pistas. Desliza en el museo para cambiar de especie, toca el dibujo para esconder los controles o usa las flechas con el teclado.

Explorar organiza las especies por generación, con filtros de región, generación y tipo en los récords. Los datos de especie, las descripciones y los multiplicadores proceden de [PokéAPI](https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv). La relación con la [geografía real](https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_world_in_relation_to_the_real_world) es orientativa. Los posibles orígenes de nombres son interpretaciones de una selección. Las voces del dispositivo leen el texto en español e inglés. Su disponibilidad depende del sistema.

Cada perfil tiene un registro local de descubrimientos, favoritos, equipos, misiones y estatura opcional. Los 125 cm iniciales son un ejemplo. Estos datos no se incluyen en la copia ni en la sincronización del álbum. La altura dibujada es orientativa, las barras usan los datos de cada ficha. La cobertura del equipo supone ataques de sus propios tipos y no considera habilidades ni objetos.

## Juegos y voces

Cada juego tiene 24 niveles en cuatro dificultades. El memorama incluye 3, 4, 6 u 8 parejas. Los otros juegos proponen 3, 5, 7 u 8 retos por nivel. El progreso se guarda por perfil en este dispositivo. Puedes agregar dibujos transparentes en PNG o WebP nombrados por número de Pokédex o nombre de especie. Los dibujos quedan en IndexedDB y no forman parte de la copia del álbum.

## Fichas y pronunciación

Toca la ilustración para verla a pantalla completa. Cierra el visor con la X o Escape para regresar a la ficha. Se mantiene la forma y la variante shiny seleccionada.

Sonido reproduce el grito de la especie. Español e Inglés reproducen grabaciones de Pokédex 3D Pro para las especies 001 a 649. Los dos paquetes aportados contienen 727 grabaciones por idioma, incluidas las formas que se eligen desde el selector de voz. Los archivos se agrupan en 13 bancos de MP3 bajo voices/ y se cargan al abrir las fichas correspondientes. Los bancos se distribuyen junto con su índice en index.html. Las grabaciones pertenecen a sus respectivos titulares.

Fuentes de los paquetes aportados · [Español](https://sounds.spriters-resource.com/3ds/pokedex3dpro/asset/401902/) · [Inglés](https://sounds.spriters-resource.com/3ds/pokedex3dpro/asset/401872/)
