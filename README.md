# GauntletWeb
Proyecto primer trimestre para Marcas, Entornos y Bases de Datos

# Miembros
A pesar de que el repositorio fue creado por a30374-byte (Diego Miguel), tanto a30374-byte (Diego Miguel) como edualdillo (Eduardo) son Owners del repositorio.

# Funcionamiento
Para que funcione el backend, se deben instalar dependencias con el siguiente comando: *npm install express cors knex sqlite3*, tambien basta con unicamente *npm install*, y para ejecutar el codigo es con el siguiente comando: *npm run start*. Otro requisito básico es preparar la Base de Datos, usando los archivos situados en src/database. Estos se deberán ejecutar con *node archivo.js* de uno en uno en el siguiente orden:
1. create-table.js
2. insert-types.js
3. insert-natures.js
4. insert-locations.js
5. insert-items.js
6. insert-abilities.js
7. insert-pokedex.js
   
Todo el código se puede verificar mediante la colección de Postman adjunta

Para que funcione el frontend, el codigo debe de confiar en la carpeta para poder lanzar el frontend con la opcion "Go Live". En caso de no tener esa extensión, se puede abrir los archivos .html desde tu explorador de archivos, la conexión entre ficheros se mantiene.
