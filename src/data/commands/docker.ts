import type {Cmd} from '../types';

export const dockerCommands: Cmd[] = [
  {
    id: 'docker-build',
    short: 'docker build',
    title: 'Construir una imagen desde un Dockerfile',
    description:
      '`-t` le pone nombre y tag. El `.` es el contexto de build (la carpeta actual, donde está el `Dockerfile`).',
    command: 'docker build -t java-basic-api:local .',
    page: '/docker/imagenes#docker-build',
    parts: [
      {token: 'docker build', meaning: 'Construye una imagen a partir de un Dockerfile.'},
      {token: '-t', meaning: 'Etiqueta (tag) la imagen resultante con el nombre que sigue.'},
      {token: 'java-basic-api:local', variable: true, meaning: 'Nombre y tag de la imagen, con formato `nombre:tag`.'},
      {token: '.', variable: true, meaning: 'Contexto de build: la carpeta cuyo contenido puede usar el Dockerfile (`COPY`). Ahí se busca el `Dockerfile`.'},
    ],
  },
  {
    id: 'docker-build-target',
    short: 'build --target',
    title: 'Construir solo hasta un stage',
    description:
      'Útil para depurar un Dockerfile multi-stage: se detiene en el stage indicado y la imagen resultante es ese stage.',
    command: 'docker build --target builder -t java-basic-api:builder .',
    page: '/docker/imagenes#docker-build-target',
    parts: [
      {token: 'docker build', meaning: 'Construye una imagen a partir de un Dockerfile.'},
      {token: '--target builder', variable: true, meaning: 'Construye solo hasta el stage llamado `builder` (el `AS builder` del Dockerfile) y se detiene ahí.'},
      {token: '-t java-basic-api:builder', variable: true, meaning: 'Nombre y tag de la imagen resultante. Conviene un tag distinto para no pisar la imagen completa.'},
      {token: '.', variable: true, meaning: 'Contexto de build.'},
    ],
  },
  {
    id: 'docker-tag',
    short: 'docker tag',
    title: 'Etiquetar una imagen con otra versión',
    description:
      'No copia la imagen: crea un segundo nombre que apunta a la misma.',
    command: 'docker tag java-basic-api:local java-basic-api:0.0.3',
    page: '/docker/imagenes#docker-tag',
    parts: [
      {token: 'docker tag', meaning: 'Crea un nombre adicional para una imagen existente.'},
      {token: 'java-basic-api:local', variable: true, meaning: 'Imagen de origen (la que ya existe).'},
      {token: 'java-basic-api:0.0.3', variable: true, meaning: 'Nombre nuevo. Un tag fijo como `0.0.3` evita que Kubernetes intente descargarla siempre, como pasaría con `:latest`.'},
    ],
  },
  {
    id: 'docker-save-import',
    short: 'docker save|ctr',
    title: 'Copiar una imagen al nodo de Kubernetes (sin registry)',
    description:
      'Con docker-desktop el nodo es un contenedor con su propio almacén de imágenes, así que no ve las que construyes con `docker build`. Se exporta con `docker save` y se importa dentro del nodo con `ctr`.',
    command:
      'docker save java-basic-api:0.0.3 | docker exec -i desktop-control-plane ctr -n k8s.io images import -',
    page: '/docker/imagenes#docker-save-import',
    parts: [
      {token: 'docker save java-basic-api:0.0.3', variable: true, meaning: 'Exporta la imagen como un archivo tar y lo escribe en la salida estándar.'},
      {token: '|', meaning: 'Pipe: la salida del primer comando es la entrada del segundo, sin crear un archivo intermedio.'},
      {token: 'docker exec', meaning: 'Ejecuta un comando dentro de un contenedor en marcha (aquí, el nodo).'},
      {token: '-i', meaning: 'Mantiene la entrada estándar abierta, para recibir el tar del pipe.'},
      {token: 'desktop-control-plane', meaning: 'Nombre del contenedor que es el nodo de Kubernetes de docker-desktop.'},
      {token: 'ctr', meaning: 'Cliente de containerd, el runtime que usa el nodo.'},
      {token: '-n k8s.io', meaning: 'Namespace de containerd donde Kubernetes busca imágenes. Si importas en otro, Kubernetes no la ve.'},
      {token: 'images import', meaning: 'Importa una imagen al almacén del nodo.'},
      {token: '-', meaning: 'Lee el tar desde la entrada estándar en lugar de un archivo.'},
    ],
  },
  {
    id: 'crictl-images',
    short: 'crictl images',
    title: 'Listar las imágenes que ve el nodo de Kubernetes',
    description: 'Para comprobar que la importación funcionó.',
    command: 'docker exec desktop-control-plane crictl images',
    page: '/docker/imagenes#crictl-images',
    parts: [
      {token: 'docker exec', meaning: 'Ejecuta un comando dentro de un contenedor en marcha.'},
      {token: 'desktop-control-plane', meaning: 'El contenedor que es el nodo de Kubernetes.'},
      {token: 'crictl images', meaning: 'Lista las imágenes que conoce el runtime del nodo, es decir, las que Kubernetes puede usar.'},
    ],
  },
  {
    id: 'docker-run',
    short: 'docker run',
    title: 'Correr un contenedor y publicar un puerto',
    description:
      '`-p 8081:8080` expone el puerto 8080 del contenedor en el 8081 de tu máquina. `--rm` lo borra al detenerse.',
    command: 'docker run --rm -p 8081:8080 java-basic-api:local',
    page: '/docker/contenedores#docker-run',
    parts: [
      {token: 'docker run', meaning: 'Crea y arranca un contenedor a partir de una imagen.'},
      {token: '--rm', meaning: 'Borra el contenedor automáticamente cuando se detiene.'},
      {token: '-p 8081:8080', variable: true, meaning: 'Publica un puerto con formato `puerto-de-tu-máquina:puerto-del-contenedor`.'},
      {token: 'java-basic-api:local', variable: true, meaning: 'Imagen a ejecutar.'},
    ],
  },
  {
    id: 'docker-run-detached',
    short: 'docker run -d',
    title: 'Correr en segundo plano con nombre',
    description:
      '`-d` lo suelta de la terminal; `--name` permite referirlo después en `logs` y `stop`.',
    command:
      'docker run -d --rm --name java-basic-api -p 8081:8080 java-basic-api:local',
    page: '/docker/contenedores#docker-run-detached',
    parts: [
      {token: 'docker run', meaning: 'Crea y arranca un contenedor a partir de una imagen.'},
      {token: '-d', meaning: 'Detached: corre en segundo plano y devuelve la terminal.'},
      {token: '--rm', meaning: 'Borra el contenedor automáticamente cuando se detiene.'},
      {token: '--name java-basic-api', variable: true, meaning: 'Nombre del contenedor, para usarlo en `docker logs` y `docker stop` en lugar del id.'},
      {token: '-p 8081:8080', variable: true, meaning: 'Publica `puerto-de-tu-máquina:puerto-del-contenedor`.'},
      {token: 'java-basic-api:local', variable: true, meaning: 'Imagen a ejecutar.'},
    ],
  },
  {
    id: 'docker-run-env',
    short: 'docker run -e',
    title: 'Pasar una variable de entorno',
    description:
      '`-e` sobreescribe el valor por defecto de la imagen (aquí `APP_HOST`, que en la imagen vale `docker`).',
    command: 'docker run --rm -p 8081:8080 -e APP_HOST=otro java-basic-api:local',
    page: '/docker/contenedores#docker-run-env',
    parts: [
      {token: 'docker run --rm', meaning: 'Crea y arranca un contenedor que se borra al detenerse.'},
      {token: '-p 8081:8080', variable: true, meaning: 'Publica `puerto-de-tu-máquina:puerto-del-contenedor`.'},
      {token: '-e APP_HOST=otro', variable: true, meaning: 'Define la variable de entorno `APP_HOST` con el valor `otro`. Gana sobre el `ENV` del Dockerfile.'},
      {token: 'java-basic-api:local', variable: true, meaning: 'Imagen a ejecutar. Las opciones van **antes** de la imagen.'},
    ],
  },
  {
    id: 'docker-logs',
    short: 'docker logs -f',
    title: 'Ver logs en vivo',
    description:
      '`-f` sigue el log (como `tail -f`). `Ctrl+C` sale sin detener el contenedor.',
    command: 'docker logs -f java-basic-api',
    page: '/docker/contenedores#docker-logs',
    parts: [
      {token: 'docker logs', meaning: 'Muestra la salida (stdout y stderr) de un contenedor.'},
      {token: '-f', meaning: 'Follow: queda esperando y muestra las líneas nuevas conforme llegan.'},
      {token: 'java-basic-api', variable: true, meaning: 'Nombre (o id) del contenedor, el de `--name`.'},
    ],
  },
  {
    id: 'docker-stop',
    short: 'docker stop',
    title: 'Detener un contenedor',
    description:
      'Con `--rm` en el `run`, al detenerlo también se elimina.',
    command: 'docker stop java-basic-api',
    page: '/docker/contenedores#docker-stop',
    parts: [
      {token: 'docker stop', meaning: 'Pide al contenedor que termine: envía `SIGTERM` y, si no responde en 10 segundos, `SIGKILL`.'},
      {token: 'java-basic-api', variable: true, meaning: 'Nombre (o id) del contenedor.'},
    ],
  },
];
