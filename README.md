# NYT Books Explorer

Aplicacion Angular + PWA para consultar listas de libros del New York Times Books API, con filtros por categoria, autor, titulo y fecha de publicacion.

## 1. Que hace este proyecto

La aplicacion permite:

- Consultar la lista actual `series-books`.
- Cambiar la categoria por cualquier lista disponible del NYT.
- Filtrar libros por autor y titulo.
- Consultar listas por fecha.
- Ejecutarse como PWA.
- Mostrar una alerta cuando no hay conexion a internet.

## 2. Requisitos previos

Antes de empezar, asegurate de tener instalado:

- `git`
- `Node.js` 20 o superior
- `npm` 10 o superior
- Un navegador moderno como Chrome o Edge

Puedes validar versiones con:

```bash
node -v
npm -v
git --version
```

## 3. Clonar el repositorio

1. Abre una terminal.
2. Ve a la carpeta donde quieres guardar el proyecto.
3. Clona el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

4. Entra a la carpeta del proyecto:

```bash
cd nyt2
```

## 4. Instalar dependencias

Ejecuta:

```bash
npm install
```

Esto descargara Angular, RxJS y el resto de dependencias necesarias para levantar la aplicacion.

## 5. Configurar la API del New York Times

La app consume el servicio `Books API` del New York Times usando las variables del archivo de entorno:

- `src/environments/environment.ts`
- `src/environments/environment.prod.ts`

Las variables usadas son:

```ts
nytApiBaseUrl: 'https://api.nytimes.com/svc/books/v3'
nytApiKey: 'TU_API_KEY'
```

Si necesitas cambiar la clave:

1. Abre `src/environments/environment.ts`.
2. Reemplaza el valor de `nytApiKey`.
3. Haz lo mismo en `src/environments/environment.prod.ts`.

Si aun no tienes una API key, puedes solicitarla en el portal para desarrolladores del New York Times.

## 6. Ejecutar la aplicacion en desarrollo

Inicia el servidor local con:

```bash
npm start
```

Luego abre:

```text
http://localhost:4200
```

En desarrollo la aplicacion se recarga automaticamente cuando cambias archivos.

## 7. Como usar la aplicacion paso a paso

Al abrir la app vas a ver un panel con filtros y un listado de resultados.

### Flujo basico

1. Entra a `http://localhost:4200`.
2. Espera a que cargue la lista inicial `series-books`.
3. Revisa las tarjetas con titulo, autor, ranking, descripcion y enlaces de compra.

### Buscar por categoria

1. Abre el selector `Categoria`.
2. Elige una lista del NYT, por ejemplo `hardcover-fiction`.
3. Haz clic en `Buscar libros`.

### Filtrar por autor

1. Escribe un nombre en el campo `Autor`.
2. Haz clic en `Buscar libros`.
3. La lista mostrara solo coincidencias por autor o contributor.

### Filtrar por titulo

1. Escribe parte del titulo en `Nombre del libro`.
2. Haz clic en `Buscar libros`.

### Consultar por fecha

1. Selecciona una fecha en `Fecha publicada`.
2. Escoge una categoria.
3. Haz clic en `Buscar libros`.

Formato esperado:

```text
AAAA-MM-DD
```

### Ver los best sellers actuales

1. Selecciona una categoria.
2. Haz clic en `Ver best sellers`.

### Volver a la lista principal

Haz clic en `Cargar Series Books actual`.

## 8. Probar la PWA y el modo sin internet

La app tiene `service worker` habilitado en produccion.

### Generar build de produccion

```bash
npm run build
```

### Levantar la version compilada

```bash
npm run serve:ssr:nyt2
```

Luego abre la URL que muestre el servidor.

### Probar instalacion como PWA

1. Abre la aplicacion en Chrome o Edge.
2. Busca el icono de instalar en la barra del navegador.
3. Instala la app.
4. Abrela como aplicacion independiente.

### Probar el estado offline

1. Con la app abierta, desconecta internet o usa DevTools.
2. En Chrome DevTools entra a `Network`.
3. Cambia el estado a `Offline`.
4. La aplicacion debe mostrar el mensaje:

```text
No hay conexion. Conectate para seguir.
```

## 9. Endpoints que usa o expone el servicio

El servicio principal esta en:

- `src/app/core/services/nyt-books.service.ts`

Metodos disponibles:

- `getCurrentSeriesBooks()`
- `getListByDate(date, listName)`
- `getBestSellerListNames()`
- `getOverview(date)`
- `searchBookReviews(filters)`
- `getBestSellerHistory(filters)`
- `getDateBasedList(date, listName)`

## 10. Como probar los endpoints

Puedes probarlos con navegador, Postman, Insomnia o `curl`.

La base es:

```text
https://api.nytimes.com/svc/books/v3
```

Recuerda reemplazar `TU_API_KEY` por tu clave real.

### 10.1. Obtener la lista actual `series-books`

```bash
curl "https://api.nytimes.com/svc/books/v3/lists/current/series-books.json?api-key=TU_API_KEY"
```

### 10.2. Obtener una lista por fecha y categoria

Ejemplo con `hardcover-fiction`:

```bash
curl "https://api.nytimes.com/svc/books/v3/lists/2024-01-07/hardcover-fiction.json?api-key=TU_API_KEY"
```

### 10.3. Obtener nombres de listas disponibles

```bash
curl "https://api.nytimes.com/svc/books/v3/lists/names.json?api-key=TU_API_KEY"
```

### 10.4. Obtener overview de listas

```bash
curl "https://api.nytimes.com/svc/books/v3/lists/overview.json?published_date=current&api-key=TU_API_KEY"
```

Tambien puedes consultar una fecha concreta:

```bash
curl "https://api.nytimes.com/svc/books/v3/lists/overview.json?published_date=2024-01-07&api-key=TU_API_KEY"
```

### 10.5. Buscar reviews de libros

Por titulo:

```bash
curl "https://api.nytimes.com/svc/books/v3/reviews.json?title=It&api-key=TU_API_KEY"
```

Por autor:

```bash
curl "https://api.nytimes.com/svc/books/v3/reviews.json?author=Stephen%20King&api-key=TU_API_KEY"
```

Por ISBN:

```bash
curl "https://api.nytimes.com/svc/books/v3/reviews.json?isbn=9781524763138&api-key=TU_API_KEY"
```

### 10.6. Consultar historial de best sellers

```bash
curl "https://api.nytimes.com/svc/books/v3/lists/best-sellers/history.json?author=Stephen%20King&api-key=TU_API_KEY"
```

Con paginacion:

```bash
curl "https://api.nytimes.com/svc/books/v3/lists/best-sellers/history.json?author=Stephen%20King&offset=20&api-key=TU_API_KEY"
```

## 11. Errores comunes

### Error 401 o 403

La API key no es valida o no tiene permisos.

### Error 404

La categoria o la fecha consultada no existen para esa lista.

### Error 429

Se supero el limite de peticiones del NYT.

### La app no carga datos

Revisa:

- Que tengas internet.
- Que la API key siga activa.
- Que el formato de fecha sea `AAAA-MM-DD`.
- Que el endpoint o la categoria sean validos.

## 12. Scripts utiles

```bash
npm start
npm run build
npm run watch
npm test
npm run serve:ssr:nyt2
```

## 13. Ejecutar con Docker y Nginx

### Construir la imagen

```bash
docker build -t nyt2-nginx .
```

### Ejecutar el contenedor

```bash
docker run --rm -p 8080:80 nyt2-nginx
```

Luego abre:

```text
http://localhost:8080
```

### Levantar con Docker Compose

```bash
docker compose up --build
```

Para detenerlo:

```bash
docker compose down
```

Archivos usados para Docker:

- `Dockerfile`
- `nginx/default.conf`
- `docker-compose.yml`
- `.dockerignore`

## 14. Estructura principal del proyecto

```text
src/
  app/
    core/
      models/
      services/
    features/
      series-books/
    shared/
  environments/
```

## 15. Notas

- El `service worker` se activa en build de produccion.
- La app usa Angular standalone components.
- El punto de entrada principal de la UI es `src/app/features/series-books/pages/series-books-page`.
