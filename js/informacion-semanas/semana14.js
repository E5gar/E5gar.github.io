window.cuadernoWeeksData = window.cuadernoWeeksData || {};
cuadernoWeeksData[14] = {
  left: [
    {
      chip: 'Tema',
      title: 'Desarrollar Aplicaciones con Microservicios en Django',
    },
    {
      subtitle: 'Definiciones',
    },
    {
      text: '<b>Arquitectura Monolítica</b> <br> Es el modelo donde toda la aplicación se construye, despliega y escala como una sola unidad. Los módulos comparten el mismo código, proceso y base de datos, por lo que resulta simple de desarrollar y depurar, pero cualquier cambio requiere volver a desplegar todo el sistema y una falla puede afectar a la aplicación completa.',
    },
    {
      text: '<b>Microservicios</b> <br> Es un estilo de arquitectura que divide una aplicación en servicios pequeños e independientes, donde cada uno cumple una responsabilidad concreta, se despliega por separado y se comunica con los demás mediante APIs. Cada servicio puede escalar, actualizarse y fallar sin detener al resto del sistema.',
      table: {
        headers: ['Aspecto', 'Monolito', 'Microservicios'],
        rows: [
          ['Despliegue', 'Único para toda la aplicación', 'Independiente por servicio'],
          ['Escalado', 'Se replica todo el sistema', 'Se replica solo el servicio que lo requiere'],
          ['Base de datos', 'Compartida', 'Una por servicio'],
          ['Complejidad', 'Baja al inicio', 'Alta en redes, consistencia y monitoreo'],
          [
            'Ideal para',
            'Equipos y proyectos pequeños',
            'Dominios grandes con equipos independientes',
          ],
        ],
        caption: 'Diferencia entre monolito y microservicios',
      },
    },
    {
      text: '<b>Bounded Context</b> <br> Es el límite dentro del cual un concepto del negocio tiene un significado único y una responsabilidad. Se emplea como criterio para decidir qué parte del sistema se convierte en un servicio, por ejemplo la autenticación de usuarios y el catálogo de productos son contextos distintos, con sus propios datos y reglas.',
    },
    {
      text: '<b>Ventajas y Desafíos</b> <br> Dividir un sistema en servicios resuelve algunos problemas pero introduce otros que antes no existían. Por ello solo se justifica cuando el dominio y el equipo lo requieren.',
      table: {
        headers: ['Ventajas', 'Desafíos'],
        rows: [
          ['Despliegue independiente', 'Comunicación por red con latencia y fallos'],
          ['Escalado granular por servicio', 'Consistencia de datos entre servicios'],
          ['Aislamiento de fallos', 'Monitoreo y depuración distribuidos'],
          ['Libertad de tecnología por servicio', 'Mayor esfuerzo de configuración y despliegue'],
        ],
        caption: 'Ventajas y desafíos de los microservicios',
      },
    },
    {
      text: '<b>Servicio Django Independiente</b> <br> Cada microservicio se crea como un proyecto Django propio con sus modelos, serializadores, vistas, rutas, dependencias en requirements.txt y configuración. No comparte código con otros servicios, de manera que pueda desplegarse y modificarse por separado, exponiendo únicamente una API REST de los recursos que le pertenecen.',
    },
    {
      text: '<b>Database per Service</b> <br> Patrón donde cada servicio es dueño de su propia base de datos y ningún otro servicio accede a ella de forma directa. Evita el acoplamiento implícito entre servicios y permite que cada uno tenga sus migraciones y motor de datos. Si un servicio requiere datos de otro, los solicita mediante su API y no con un JOIN entre bases.',
    },
    {
      text: '<b>Consistencia entre Servicios</b> <br> Al no existir una única base de datos, no se dispone de una transacción que abarque varios servicios. Se opta entonces por una consistencia eventual, donde los datos de los distintos servicios pueden diferir por un instante hasta sincronizarse, y las operaciones que involucran a varios servicios se resuelven con eventos, APIs idempotentes o con el patrón Saga, que ejecuta pasos locales y los compensa si alguno falla.',
    },
    {
      text: '<b>API Gateway</b> <br> Es un punto de entrada único que recibe las peticiones externas y las dirige al servicio que corresponda. Además puede centralizar tareas transversales como autenticación, límite de peticiones y registro. En Kubernetes dicha función la cumple el Ingress.',
    },
    {
      text: '<b>Comunicación entre Servicios</b> <br> Los servicios intercambian información de 2 maneras, según si el emisor requiere esperar la respuesta.',
      table: {
        headers: ['Tipo', 'Funcionamiento', 'Tecnología'],
        rows: [
          ['Síncrona', 'El emisor espera la respuesta del receptor', 'REST en HTTP, gRPC'],
          [
            'Asíncrona',
            'El emisor envía un mensaje y continúa sin esperar',
            'Colas de mensajes como RabbitMQ y Kafka',
          ],
        ],
        caption: 'Comunicación síncrona y asíncrona',
      },
    },
    {
      text: '<b>Cliente HTTP entre Servicios</b> <br> Un servicio que consume a otro actúa como cliente HTTP, por lo general con la librería requests. Como la red puede fallar, toda llamada debe controlar el tiempo de espera y contar con una política ante errores, de lo contrario un servicio lento puede bloquear a todos los que dependen de él.',
      table: {
        headers: ['Mecanismo', 'Función'],
        rows: [
          ['Timeout', 'Tiempo máximo de espera antes de abandonar la petición'],
          ['Retry', 'Reintenta la petición cuando falla por un error'],
          ['Backoff exponencial', 'Aumenta el tiempo entre reintentos para no saturar al servicio'],
          [
            'Circuit breaker',
            'Deja de llamar a un servicio caído durante un periodo para que se recupere',
          ],
          ['Idempotency key', 'Identificador que evita duplicar una operación al reintentarla'],
        ],
        caption: 'Mecanismos de resiliencia en el cliente',
      },
    },
    {
      text: '<b>Trazabilidad con X-Request-ID</b> <br> Es una cabecera con un identificador único que se genera en la primera petición y se propaga a cada servicio que se invoque. Gracias a ello, todos los registros de una misma operación se pueden rastrear entre los distintos servicios, lo que facilita depurar errores en un sistema distribuido.',
    },
    {
      text: '<b>Contenedor</b> <br> Es un proceso aislado que empaqueta la aplicación junto con sus dependencias y configuración, de tal manera que se ejecute igual en cualquier equipo. A diferencia de una máquina virtual, no incluye un sistema operativo, dado que comparte el núcleo del sistema anfitrión, por lo que es más ligero y arranca en segundos.',
      table: {
        headers: ['Aspecto', 'Máquina virtual', 'Contenedor'],
        rows: [
          [
            'Sistema operativo',
            'Uno completo por cada máquina',
            'Comparte el núcleo del anfitrión',
          ],
          ['Tamaño', 'Gigabytes', 'Megabytes'],
          ['Arranque', 'Minutos', 'Segundos'],
          ['Aislamiento', 'Total', 'A nivel de proceso'],
        ],
        caption: 'Diferencia entre máquina virtual y contenedor',
      },
    },
    {
      text: '<b>Docker</b> <br> Es la plataforma que permite crear, distribuir y ejecutar contenedores. Una imagen es la plantilla de solo lectura construida por capas que contiene el código y sus dependencias, y un contenedor es la instancia en ejecución de una imagen. Las imágenes se almacenan en un registro como Docker Hub.',
    },
    {
      text: '<b>Dockerfile</b> <br> Archivo de texto con las instrucciones para construir una imagen. Cada instrucción genera una capa que Docker guarda en caché, por lo que el orden importa, lo que cambia con menos frecuencia debe ir primero.',
      table: {
        headers: ['Instrucción', 'Función'],
        rows: [
          ['FROM', 'Define la imagen base, por ejemplo python:3.11-slim'],
          ['WORKDIR', 'Establece el directorio de trabajo dentro de la imagen'],
          ['COPY', 'Copia archivos del proyecto hacia la imagen'],
          ['RUN', 'Ejecuta un comando durante la construcción, como pip install'],
          ['ENV', 'Define variables de entorno'],
          ['EXPOSE', 'Documenta el puerto que utiliza la aplicación'],
          ['USER', 'Indica el usuario con el que se ejecuta el contenedor'],
          ['HEALTHCHECK', 'Define cómo comprobar que el contenedor funciona'],
          ['CMD', 'Comando por defecto que se ejecuta al iniciar el contenedor'],
        ],
        caption: 'Instrucciones principales de un Dockerfile',
      },
    },
    {
      text: '<b>Cache de Capas</b> <br> Docker reutiliza las capas que no han cambiado al volver a construir una imagen. Por ello se copia primero el archivo requirements.txt y se instalan las dependencias, y recién después se copia el código fuente, de esta manera un cambio en el código no obliga a reinstalar todas las librerías.',
    },
    {
      text: '<b>Multi-stage Build</b> <br> Técnica que usa varias etapas dentro del mismo Dockerfile. En la primera etapa, llamada builder, se instalan las dependencias y herramientas de compilación, y en la etapa final, llamada runtime, solo se copia lo necesario para ejecutar la aplicación. El resultado es una imagen más pequeña y con menor superficie de ataque.',
    },
    {
      text: '<b>Usuario No-Root</b> <br> Por defecto un contenedor se ejecuta como root, lo que implica que si la aplicación es comprometida, el atacante tendría privilegios dentro del contenedor. La buena práctica es crear un usuario sin privilegios con RUN adduser e indicar USER antes de iniciar la aplicación.',
    },
    {
      text: '<b>.dockerignore</b> <br> Archivo que lista lo que no debe enviarse al contexto de construcción, como venv, __pycache__, .git y .env. Reduce el tamaño de la imagen, acelera la construcción y evita que credenciales o archivos innecesarios queden dentro de ella.',
    },
    {
      text: '<b>Comandos de Docker</b> <br> Permiten construir imágenes y gestionar contenedores desde la terminal.',
      table: {
        headers: ['Comando', 'Función'],
        rows: [
          ['docker build -t nombre .', 'Construye una imagen a partir del Dockerfile'],
          ['docker run -p 8000:8000 nombre', 'Crea y ejecuta un contenedor publicando un puerto'],
          ['docker ps', 'Lista los contenedores en ejecución'],
          ['docker images', 'Lista las imágenes y su tamaño'],
          ['docker logs contenedor', 'Muestra los registros del contenedor'],
          ['docker exec -it contenedor sh', 'Abre una terminal dentro del contenedor'],
          ['docker stats', 'Muestra el consumo de CPU y memoria'],
        ],
        caption: 'Comandos principales de Docker',
      },
    },
    {
      text: '<b>Docker Compose</b> <br> Herramienta que define y ejecuta varios contenedores a partir de un archivo docker-compose.yml. Cada contenedor es un servicio, y con un solo comando se construyen, conectan e inician todos. Los servicios se comunican entre sí por el nombre del servicio, que funciona como nombre de host dentro de la red interna.',
      table: {
        headers: ['Elemento', 'Función'],
        rows: [
          ['services', 'Lista de los contenedores que conforman la aplicación'],
          ['build / image', 'Origen de la imagen del servicio'],
          ['env_file', 'Archivo desde donde se cargan las variables de entorno'],
          ['ports', 'Publica un puerto del contenedor en el equipo anfitrión'],
          ['volumes', 'Conserva los datos fuera del contenedor para que persistan'],
          ['networks', 'Red interna que conecta los servicios'],
          [
            'depends_on',
            'Define el orden de inicio, con condition service_healthy espera a que el servicio esté sano',
          ],
        ],
        caption: 'Elementos principales de docker-compose.yml',
      },
    },
    {
      text: '<b>Comandos de Compose</b> <br> Gestionan el conjunto de servicios definidos en el archivo.',
      table: {
        headers: ['Comando', 'Función'],
        rows: [
          ['docker compose up --build', 'Construye las imágenes e inicia los servicios'],
          ['docker compose ps', 'Muestra el estado de los servicios'],
          ['docker compose logs web', 'Muestra los registros de un servicio'],
          ['docker compose up --scale web=2', 'Inicia varias réplicas de un servicio'],
          ['docker compose down', 'Detiene y elimina los contenedores y la red'],
        ],
        caption: 'Comandos principales de Docker Compose',
      },
    },
    {
      text: '<b>Configuración por Entorno</b> <br> Siguiendo la metodología de The Twelve-Factor App, la configuración que cambia entre entornos, como credenciales, claves y direcciones, se guarda en variables de entorno y no dentro del código. El archivo .env contiene los valores y no se sube al repositorio, mientras que .env.example documenta las variables sin exponer sus valores. Cada servicio usa variables propias, para no compartir credenciales.',
    },
    {
      text: '<b>Gunicorn en Contenedores</b> <br> El servidor runserver de Django está diseñado solo para desarrollo, por lo que dentro de un contenedor se emplea un servidor WSGI como Gunicorn, que atiende las peticiones con varios procesos trabajadores. Se indica en el CMD del Dockerfile, enlazado a 0.0.0.0 para recibir conexiones desde fuera del contenedor.',
    },
    {
      text: '<b>Health Check</b> <br> Es un endpoint como /health/, que informa si el servicio se encuentra en condiciones de atender peticiones. Responde con 200 si sus dependencias, como la base de datos, funcionan, y con 503 si alguna falla. Docker, Compose y Kubernetes lo consultan periódicamente para decidir si un contenedor está sano.',
    },
    {
      text: '<b>Kubernetes</b> <br> Es una plataforma de código abierto que orquesta contenedores en uno o varios equipos. Se encarga de desplegarlos, reiniciarlos cuando fallan, escalarlos y exponerlos, a partir de un estado deseado que se declara en archivos YAML. Un clúster está formado por el plano de control, que toma las decisiones, y los nodos, que ejecutan los contenedores. Minikube y k3s permiten crear un clúster local para desarrollo.',
    },
    {
      text: '<b>Comandos de kubectl</b> <br> Es la herramienta de línea de comandos para interactuar con el clúster.',
      table: {
        headers: ['Comando', 'Función'],
        rows: [
          ['kubectl apply -f archivo.yaml', 'Crea o actualiza los objetos de un manifiesto'],
          ['kubectl get pods, svc, ingress', 'Lista los objetos del clúster'],
          ['kubectl describe pod nombre', 'Muestra el detalle y los eventos de un objeto'],
          ['kubectl logs pod', 'Muestra los registros de un Pod'],
          ['kubectl scale --replicas=3', 'Cambia el número de réplicas'],
          ['kubectl rollout status', 'Verifica el avance de una actualización'],
          ['kubectl top pods', 'Muestra el consumo de CPU y memoria'],
        ],
        caption: 'Comandos principales de kubectl',
      },
    },
    {
      text: '<b>Probes</b> <br> Son comprobaciones que Kubernetes realiza en un contenedor, usualmente consultando el endpoint /health/. Cada una se encarga de una decisión distinta.',
      table: {
        headers: ['Probe', 'Pregunta', 'Si falla'],
        rows: [
          ['readinessProbe', '¿Puede recibir tráfico?', 'Se retira del balanceo del Service'],
          ['livenessProbe', '¿Sigue funcionando?', 'Kubernetes reinicia el contenedor'],
          ['startupProbe', '¿Terminó de arrancar?', 'Se posponen las demás probes'],
        ],
        caption: 'Probes de Kubernetes',
      },
    },
    {
      text: '<b>Escalado Horizontal</b> <br> Consiste en aumentar el número de réplicas de un servicio para repartir la carga, a diferencia del escalado vertical que le asigna más recursos a una sola instancia. En Kubernetes se realiza de forma manual con kubectl scale o automática con el Horizontal Pod Autoscaler, que ajusta las réplicas según el uso de CPU o memoria. Para ello se declaran en cada contenedor los recursos requests, que son los garantizados, y limits, que son el máximo permitido.',
    },
    {
      text: '<b>Graceful Shutdown</b> <br> Es el apagado ordenado de un contenedor. Kubernetes envía la señal SIGTERM, el servicio deja de aceptar peticiones nuevas, termina las que están en curso y luego finaliza. Si no lo hace dentro del plazo establecido recibe SIGKILL y se cierra de forma forzada.',
    },
    {
      text: '<b>JWT</b> <br> JSON Web Token. Es un token firmado que contiene los datos del usuario, de manera que el servicio que lo recibe verifica su validez sin consultar una base de datos, lo cual lo hace adecuado para microservicios dado que la autenticación no guarda estado. Se compone de 3 partes codificadas en Base64 y separadas por puntos. El cliente lo envía en cada petición con la cabecera Authorization: Bearer seguido del token.',
      table: {
        headers: ['Parte', 'Contenido'],
        rows: [
          ['Header', 'Algoritmo de firma y tipo de token'],
          [
            'Payload',
            'Claims como sub con el usuario, scope con permisos, iat con la fecha de emisión y exp con la de expiración',
          ],
          ['Signature', 'Firma que garantiza que el token no ha sido alterado'],
        ],
        caption: 'Estructura de un JWT',
      },
    },
    {
      text: '<b>Firma del Token</b> <br> El payload de un JWT solo está codificado, no cifrado, por lo que no debe contener contraseñas ni datos sensibles. Lo que lo protege es la firma, que puede generarse con 2 esquemas.',
      table: {
        headers: ['Algoritmo', 'Funcionamiento', 'Uso'],
        rows: [
          [
            'HS256',
            'Una misma clave secreta firma y valida',
            'Servicios de confianza que comparten la clave',
          ],
          [
            'RS256',
            'Una clave privada firma y una clave pública valida',
            'Cuando solo el servicio de autenticación debe poder emitir tokens',
          ],
        ],
        caption: 'Algoritmos de firma de JWT',
      },
    },
    {
      text: '<b>Seguridad en Kubernetes</b> <br> Un Secret guarda sus valores en Base64, lo cual es una codificación y no un cifrado, por lo que su protección depende del control de acceso RBAC y de no subir los manifiestos con valores al repositorio. Por su parte, las NetworkPolicy limitan qué Pods pueden comunicarse entre sí, y TLS cifra el tráfico entre el cliente y el Ingress.',
    },
    {
      text: '<b>Observabilidad</b> <br> Es la capacidad de conocer el estado interno de un sistema a partir de lo que emite. En microservicios se apoya en tres tipos de datos.',
      table: {
        headers: ['Pilar', 'Contenido', 'Herramienta'],
        rows: [
          [
            'Logs',
            'Registro de eventos de cada servicio',
            'docker compose logs, kubectl logs, Loki',
          ],
          [
            'Métricas',
            'Valores numéricos en el tiempo como peticiones, errores y consumo',
            'Prometheus y Grafana',
          ],
          [
            'Trazas',
            'Recorrido de una petición a través de varios servicios',
            'Jaeger y X-Request-ID',
          ],
        ],
        caption: 'Pilares de la observabilidad',
      },
    },
    {
      text: '<b>Métricas Básicas</b> <br> Un servicio puede exponer un endpoint de métricas en formato de texto, que un sistema como Prometheus consulta de forma periódica. Entre los valores más usados se encuentran la cantidad de peticiones, de errores, el tiempo de respuesta y el estado de las dependencias.',
    },
    {
      text: '<b>Consumo del Microservicio</b> <br> Un cliente, sea un script, una colección de Postman o una aplicación web, sigue un flujo donde primero se autentica en el servicio de autenticación para obtener el token y luego lo envía en cada consulta al servicio de catálogo. Además, debe manejar las respuestas de error según su causa.',
      table: {
        headers: ['Código', 'Significado', 'Acción del cliente'],
        rows: [
          ['401', 'Token ausente, inválido o expirado', 'Volver a iniciar sesión'],
          ['403', 'El token no tiene el permiso requerido', 'Informar que no está autorizado'],
          [
            '429',
            'Se superó el límite de peticiones',
            'Esperar el tiempo de Retry-After y reintentar',
          ],
          [
            '503',
            'El servicio o su base de datos no está disponible',
            'Reintentar con backoff y notificar si persiste',
          ],
        ],
        caption: 'Manejo de errores al consumir un microservicio',
      },
    },
    {
      subtitle: 'Procedimiento',
    },
    {
      text: '1. Desarrollo de clases en hora de teoría <br> 2. Desarrollo de clases en hora práctica <br> 3. Realización de la práctica de laboratorio <br> 4. Realización de la práctica grupal <br> 5. Actualización del cuaderno de la asignatura',
      image: {
        src: 'assets/images/Semana14/Semana14Teoria.jpeg',
        alt: 'Desarrollo de clases teóricas',
        side: 'right',
        tilt: -6,
      },
    },
  ],
  right: [
    {
      chip: 'Ejercicios de Laboratorio',
    },
    {
      title: '1. Guía Práctica Semana 14',
      subtitle: 'Contenedorización de una Aplicación Django con Docker y Docker Compose',
      text: 'Se desarrolló el servicio product_service con la aplicación api, definiendo el modelo Product con nombre, precio, stock y categoría, junto con su serializer y ViewSet de Django REST Framework registrados en un router, verificando su funcionamiento con runserver. La configuración de la base de datos se preparó para cambiar de SQLite a PostgreSQL mediante variables de entorno. Luego se escribió un Dockerfile con multi-stage build, donde la etapa builder instala las dependencias a partir de requirements.txt con --no-cache-dir para aprovechar el cache de capas, y la etapa runtime parte de python:3.11-slim, copia solo lo necesario, crea un usuario no-root, expone el puerto 8000 y ejecuta la aplicación con gunicorn en lugar de runserver, acompañado de un .dockerignore que excluye venv, __pycache__ y .git. En docker-compose.yml se definieron los servicios web y db con PostgreSQL 15, cargando las credenciales desde un archivo .env y documentándolas en .env.example, con un volumen para los datos y una red interna, sin exponer el puerto de la base de datos al equipo anfitrión. Se implementó el endpoint /health/ que consulta la base de datos y responde 200 con JSON solo si esta responde, o 503 en caso contrario, y se configuró el HEALTHCHECK en el Dockerfile. Finalmente, se desplegó con docker compose up --build, se probó GET /api/products/ en Postman, se validó el escalado con docker compose up --scale web=2, se revisaron los registros con docker compose logs y el consumo de recursos con docker stats. Además, se desarrolló una aplicación web con página de inicio, calculadora de filamento, catálogo con filtros, detalle de producto, carrito de compras, tema oscuro y diseño responsive, junto con el panel administrativo de inventario.',
      image: {
        src: 'assets/images/Semana14/Semana14GuiaPractica.png',
        alt: 'Aplicación web con servicio Django contenedorizado con Docker y Docker Compose',
        side: 'right',
        tilt: 3,
      },
    },
    {
      title: '2. Guía Práctica Grupal Semana 14',
      subtitle: 'Ecosistema de Microservicios Auth y Catálogo con Django, Docker y Kubernetes',
      text: 'Trabajo desarrollado en equipo de 2 integrantes, cada uno en su propia rama de Git, uniendo el trabajo en main mediante Pull Requests. Se refactorizó el código base para construir SecurityWanka, un ecosistema de 2 microservicios Django independientes, siendo auth-service para usuarios y emisión de tokens, y catalog-service para el catálogo de vulnerabilidades CVE. Cada servicio cuenta con su propia base de datos PostgreSQL, authdb y catalogdb, con migraciones propias, datos semilla y variables de entorno segregadas en el archivo .env.example, sin compartir código entre ambos. El auth-service genera un JWT con permisos por scope, y el catalog-service lo valida mediante un middleware que responde 401 cuando el token es inválido y 403 cuando no cuenta con el permiso, además de aplicar un límite de peticiones que responde 429. La comunicación entre servicios se realiza con un cliente basado en requests con timeout, reintentos con backoff y propagación de la cabecera X-Request-ID para el seguimiento de cada petición. Se escribieron los Dockerfile multi-stage y non-root con su .dockerignore, y un docker-compose.yml con bases separadas y healthcheck, verificando el tamaño de las imágenes y que los procesos no se ejecuten como root. En Kubernetes se crearon los manifests con ConfigMap y Secret por servicio, Deployment y Service tanto de las aplicaciones como de sus bases de datos, y un Ingress por host, desplegados en Minikube con el addon de Ingress y las imágenes cargadas al clúster. Cada servicio expone /health/ que verifica la base de datos y sus dependencias, usado por readinessProbe y livenessProbe junto a los recursos requests y limits, además de endpoints de métricas básicas. Se validó el rollout con maxSurge 1 y maxUnavailable 0, el escalado con kubectl scale --replicas=3 sin interrupción del servicio, la resiliencia en caída del auth-service, el error 503 al detener un servicio o su base de datos y el reinicio automático de los pods. Para el consumo se desarrolló un script cliente que se autentica, obtiene el token, consulta el catálogo y maneja los errores 401, 429 y 503 con reintentos, además de una aplicación web con inicio, login, panel de CVE, detalle de cada CVE y una página de estado que consulta el health de ambos servicios, mostrando la traza de la petición en el navegador. Finalmente, se elaboró el README.md con el diagrama de arquitectura, la matriz de comunicación, las capturas de cada evidencia y la reflexión técnica.',
      image: {
        src: 'assets/images/Semana14/Semana14GuiaPracticaGrupal.png',
        alt: 'Aplicación web SecurityWanka con microservicios de autenticación y catálogo en Django',
        side: 'left',
        tilt: -3,
      },
    },
    {
      chip: 'Resultados',
    },
    {
      title: '1. Guía Práctica Semana 14',
      text: 'Enlace en <a href="https://github.com/E5gar/GuiaPracticaSemana14" target="_blank">GitHub</a>',
      image: {
        src: 'assets/images/Semana14/Semana14CalculadoraFilamento.png',
        alt: 'Calculadora de filamento de la aplicación web con servicio Django contenedorizado',
        side: 'right',
        tilt: 4,
      },
      pdf: {
        src: 'assets/files/Semana14/PRACTICA_SEMANA_14_GAGO_URIBE_EDGAR_ROBERT.pdf',
      },
    },
    {
      title: '2. Guía Práctica Grupal Semana 14',
      text: 'Enlace en <a href="https://github.com/E5gar/GuiaPracticaGrupalSemana14" target="_blank">GitHub</a>',
      image: {
        src: 'assets/images/Semana14/Semana14SecurityWankaPanel.png',
        alt: 'Panel de vulnerabilidades CVE de SecurityWanka con microservicios en Django',
        side: 'left',
        tilt: -4,
      },
      pdf: {
        src: 'assets/files/Semana14/Guia_Practica_Grupal_Semana_14_GAGO_HUAMANLAZO.pdf',
      },
    },
    {
      chip: 'Reflexión',
    },
    {
      title: '¿Qué aprendió?',
      text: 'En esta semana aprendí a diferenciar una arquitectura monolítica de una de microservicios, comprendiendo que dividir un sistema en servicios independientes permite desplegar y escalar cada parte por separado, pero a costa de mayor complejidad en red, consistencia y monitoreo, por lo que solo se justifica cuando el dominio tiene bounded contexts determinados. Entendí el patrón Database per Service, donde cada servicio es dueño de su base de datos y consulta a los demás mediante API en lugar de usar JOINs, así como la consistencia eventual entre servicios. En la comunicación aprendí la diferencia entre la síncrona con REST y la asíncrona con colas, y la importancia de definir timeout, reintentos con backoff exponencial y la cabecera X-Request-ID para rastrear una petición entre servicios. En Docker comprendí la diferencia entre imagen y contenedor, cómo el orden de las instrucciones del Dockerfile aprovecha el cache de capas, el uso de multi-stage build para reducir el tamaño de la imagen, la ejecución con un usuario no-root y el rol del .dockerignore, además de emplear gunicorn en lugar de runserver. Con Docker Compose aprendí a orquestar varios servicios, donde el nombre del servicio funciona como host dentro de la red, a conservar los datos con volúmenes, a separar las credenciales en un archivo .env sin subirlo al repositorio y a esperar a que la base de datos esté sana con depends_on y healthcheck. Implementé el endpoint /health/ que responde 200 o 503 según el estado de la base de datos. En Kubernetes comprendí la función del Deployment, Service, Ingress, ConfigMap y Secret, que un Secret solo codifica en Base64 y no cifra, la diferencia entre readinessProbe que retira al pod del balanceo y livenessProbe que lo reinicia, y cómo el rolling update con maxSurge y maxUnavailable permite actualizar y escalar con kubectl scale sin downtime. En seguridad aprendí la estructura de un JWT, que su payload no está cifrado y que la firma es lo que lo protege, y a distinguir el error 401 por token inválido del 403 por falta de permiso. Finalmente, comprendí los 3 pilares de la observabilidad con logs, métricas y trazas, y cómo un cliente debe manejar los errores 401, 429 y 503 al consumir los microservicios.',
    },
    {
      title: '¿Cómo aprendió?',
      text: 'En la hora de teoría se explicaron los fundamentos de microservicios, comunicación y gestión de datos entre servicios, la contenedorización con Docker y Docker Compose, la orquestación básica con Kubernetes, la seguridad con JWT y el monitoreo y escalado. En la hora de práctica se desarrolló la guía práctica creando el servicio product_service con Django REST Framework, escribiendo el Dockerfile multi-stage con usuario no-root, el docker-compose.yml con la base de datos PostgreSQL y el endpoint /health/. Luego se desplegó con docker compose up --build, se probaron los endpoints en Postman, se validó el escalado con docker compose up --scale web=2 y se revisaron los logs y el consumo de recursos con docker stats. Lo aprendido se reforzó en la práctica grupal, donde en equipo de 2 integrantes cada uno trabajó en su propia rama de Git y se refactorizó el código base para construir los servicios de autenticación y catálogo, cada uno con su propia base de datos, Dockerfile y variables de entorno. Posteriormente se escribieron los manifests de Kubernetes y se desplegaron en Minikube con el Ingress, verificando con kubectl get el estado de los pods, services e ingress. Se validó el trabajo probando el escalado a 3 réplicas sin interrumpir las peticiones, la caída del auth-service y de una base de datos para provocar el error 503, el reinicio automático de los pods y el manejo de los errores 401, 403 y 429 con un script cliente. Finalmente, se unió el trabajo con Pull Requests y se documentó en un README.md con el diagrama de arquitectura, la matriz de comunicación, las capturas de cada evidencia y la reflexión técnica.',
    },
    {
      title: 'Bibliografía',
      table: {
        headers: ['N°', 'Título', 'Tipo'],
        rows: [
          [
            '01',
            '<a href="https://infobooks.org/pdfview/net-microservices-architecture-for-containerized-net-applications-cesar-de-la-torre-bill-wagner-and-mike-rousos-16260/" target="_blank">.NET Microservices: Architecture for Containerized .NET Applications</a> - Cesar de la Torre, Bill Wagner y Mike Rousos',
            'Libro',
          ],
          [
            '02',
            '<a href="https://ebel-kliniken.com/fileadmin/user_upload/demo/dokument-2.pdf" target="_blank">Domain-Driven Design Quickly</a> - Abel Avram y Floyd Marinescu (2006)',
            'Libro',
          ],
          [
            '03',
            '<a href="https://github.com/bobbyiliev/introduction-to-docker-ebook" target="_blank">Introduction to Docker</a> - Bobby Iliev',
            'Libro',
          ],
          [
            '04',
            '<a href="https://infobooks.org/pdfview/kubernetes-for-full-stack-developers-jamon-camisso-hanif-jetha-and-katherine-juell-16257/" target="_blank">Kubernetes for Full-Stack Developers</a> - Jamon Camisso, Hanif Jetha y Katherine Juell (2020)',
            'Libro',
          ],
          [
            '05',
            '<a href="https://ebooks.karbust.me/Technology/Site%20Reliability%20Engineering%20-%20How%20Google%20Runs%20Production%20Systems%20-%20Betsy%20Beyer,%20Chris%20Jones,%20Jennifer%20Petoff,%20Niall%20Richard%20Murphy%20-%20O’Reilly%20Media%20(2016).pdf" target="_blank">Site Reliability Engineering: How Google Runs Production Systems</a> - Betsy Beyer, Chris Jones, Jennifer Petoff y Niall Richard Murphy (2016)',
            'Libro',
          ],
        ],
        caption: '',
      },
    },
  ],
};
