window.cuadernoWeeksData = window.cuadernoWeeksData || {};
cuadernoWeeksData[15] = {
  left: [
    {
      chip: 'Tema',
      title: 'Presentación de Proyecto Final de la Asignatura con Django y React',
    },
    {
      subtitle: 'Definiciones',
    },
    {
      text: '<b>Sistema de Órdenes de Servicio</b> <br> Aplicación que registra el recorrido de un vehículo dentro de un taller mecánico, desde que ingresa hasta que es entregado. Cada orden reúne los datos del cliente y del vehículo, diagnóstico, presupuesto e historial de estados, de modo que el personal y el cliente trabajan con la misma información. El proyecto se desarrolló para el taller Mecánica Automotriz Todo Racing de El Tambo, Huancayo.',
    },
    {
      text: '<b>Recepción del Vehículo</b> <br> Es el registro inicial de la orden, donde se busca el vehículo por placa y se completan los datos del cliente, kilometraje, nivel de combustible, checklist, daños visibles y objetos dejados. La placa se normaliza quitando espacios, guiones y pasándola a mayúsculas, de modo que ABC-123 y abc 123 sean el mismo vehículo. Un vehículo no puede tener 2 órdenes abiertas, y si el kilometraje es menor al de la última visita se requiere indicar un motivo.',
    },
    {
      text: '<b>Máquina de Estados</b> <br> Modelo donde la orden solo puede estar en uno de un conjunto finito de estados y cambia entre ellos mediante transiciones definidas en un diccionario de constantes. Cualquier cambio no permitido se rechaza con el error 409. Los estados Entregado, Entregado sin reparar y Anulada son cerrados, por lo que la orden ya no se puede modificar.',
      table: {
        headers: ['Estado actual', 'Estados siguientes permitidos'],
        rows: [
          ['Recibido', 'Diagnóstico, Anulada'],
          ['Diagnóstico', 'Presupuestado, Anulada'],
          ['Presupuestado', 'Aprobado, Esperando repuesto, Rechazado, Anulada'],
          ['Esperando repuesto', 'Aprobado, Anulada'],
          ['Aprobado', 'En reparación, Anulada'],
          ['En reparación', 'Control de calidad, Esperando repuesto'],
          ['Control de calidad', 'Listo, En reparación'],
          ['Listo', 'Entregado'],
          ['Rechazado', 'Entregado sin reparar'],
        ],
        caption: 'Transiciones permitidas entre estados de la orden',
      },
    },
    {
      text: '<b>Acciones con Reglas Propias y Reversión</b> <br> Los estados Presupuestado, Aprobado, Rechazado, Entregado, Entregado sin reparar y Anulada no se pueden asignar con el cambio de estado genérico, dado que cada uno requiere validaciones. Por ejemplo, el presupuesto requiere ítems, la aprobación requiere la decisión del cliente y la reserva de stock, y la entrega requiere el DNI de quien recoge. Solo el administrador puede revertir una orden de Listo a En reparación o de Entregado a Listo, dejando el motivo en el historial.',
    },
    {
      text: '<b>Permisos por Rol y por Objeto</b> <br> Los permisos se aplican en 2 niveles. El permiso por rol decide qué endpoints puede usar cada usuario, y la autorización a nivel de objeto decide sobre qué registros. Un mecánico solo lista y modifica las órdenes donde está asignado, y cada rol cuenta con una lista de campos de la orden que puede editar. Si la regla no se cumple se responde 403.',
      table: {
        headers: ['Rol', 'Alcance'],
        rows: [
          [
            'Administrador',
            'Todas las acciones, indicadores, catálogos, reversiones y corrección de placa',
          ],
          [
            'Recepción',
            'Crea órdenes, asigna mecánico y bahía, envía el presupuesto, entrega y anula',
          ],
          [
            'Mecánico',
            'Solo sus órdenes de diagnóstico, repuestos, mano de obra y estados del taller',
          ],
        ],
        caption: 'Roles del sistema de órdenes',
      },
    },
    {
      text: '<b>Enlace Público de Seguimiento</b> <br> Dirección que recibe el cliente para ver el avance de su vehículo y responder el presupuesto sin crear una cuenta. Se identifica con un token aleatorio generado con secrets.token_urlsafe(32) y la persona se valida con los últimos 4 dígitos de su celular. El cliente aprueba o rechaza cada ítem por separado, y si rechaza todos la orden pasa a Rechazado. Luego de la entrega o anulación, el enlace vence a los 7 días y responde con el error 410.',
    },
    {
      text: '<b>Protección contra Fuerza Bruta</b> <br> Un código de 4 dígitos tiene solo 10 000 combinaciones, por lo que se limitan los intentos sobre cada orden. Cada código incorrecto suma un intento fallido e informa cuántos quedan, y al llegar al máximo la orden se bloquea y responde 429 con los segundos de espera. El código se compara con hmac.compare_digest, que demora lo mismo sin importar cuántos dígitos coincidan, y el reenvío del presupuesto reinicia los intentos.',
      table: {
        headers: ['Parámetro', 'Valor'],
        rows: [
          ['Vigencia del presupuesto', '7 días'],
          ['Vigencia del enlace tras el cierre', '7 días'],
          ['Intentos permitidos del código', '5'],
          ['Bloqueo al agotar los intentos', '15 minutos'],
          ['Límite de peticiones del enlace público', '60 por minuto'],
        ],
        caption: 'Parámetros de seguridad definidos en constantes.py',
      },
    },
    {
      text: '<b>Precisión Monetaria</b> <br> El dinero se calcula con Decimal en lugar de float, porque los decimales binarios acumulan errores de redondeo, y cada resultado se redondea a centavos con ROUND_HALF_UP. Los precios del catálogo ya incluyen el IGV del 18%, por lo que la base se obtiene dividiendo el total entre 1.18. Los ítems rechazados no suman, el repuesto que trae el cliente vale cero y, si el cliente rechaza todo y se le informó el costo de revisión, solo se cobra dicha revisión.',
      table: {
        headers: ['Total con IGV', 'Base', 'IGV'],
        rows: [
          ['S/ 80.00', 'S/ 67.80', 'S/ 12.20'],
          ['S/ 50.00', 'S/ 42.37', 'S/ 7.63'],
          ['S/ 20.00', 'S/ 16.95', 'S/ 3.05'],
        ],
        caption: 'Desglose del IGV a partir del total',
      },
    },
    {
      text: '<b>Movimientos de Stock</b> <br> Cada cambio en el stock de un repuesto queda registrado como un movimiento con su tipo, cantidad, motivo, usuario, fecha y número de orden. El stock actual es el resultado de dichos movimientos y no se edita a mano, por lo que solo cambia mediante ingresos, reservas, devoluciones y mermas. Esto permite saber quién movió qué repuesto y por qué.',
      table: {
        headers: ['Tipo', 'Efecto en el stock'],
        rows: [
          ['Ingreso', 'Suma unidades, por compra o stock inicial'],
          ['Salida', 'Descuenta unidades al reservarlas para una orden'],
          ['Devolución', 'Repone unidades que no se usaron o de una orden anulada'],
          ['Merma', 'Registra una pieza defectuosa o dañada'],
        ],
        caption: 'Tipos de movimiento de stock',
      },
    },
    {
      text: '<b>Reserva de Stock de Todo o Nada</b> <br> Cuando el cliente aprueba, el servicio de órdenes envía todas las líneas en una sola solicitud al de inventario. Este bloquea las filas de los repuestos, verifica el stock de cada uno y descuenta únicamente si todos alcanzan, caso contrario no descuenta ninguno y devuelve la lista de faltantes. La orden pasa entonces a Esperando repuesto hasta reintentar la reserva, y no se puede iniciar la reparación mientras existan repuestos aprobados sin reservar.',
    },
    {
      text: '<b>Devolución de Sobrante y Merma</b> <br> La devolución de sobrante regresa al stock las piezas que no se usaron y deja de cobrarlas, si es parcial la línea se divide en una que se mantiene y otra rechazada. La merma registra una pieza defectuosa durante la reparación y repone otra desde el stock sin cobrarla 2 veces. Si no hay stock para reponerla, la línea queda sin reservar y la orden pasa a Esperando repuesto.',
    },
    {
      text: '<b>Semáforo de Atraso</b> <br> Indicador de color que calcula el servidor comparando la fecha prometida con la hora actual. No se presenta en órdenes sin fecha prometida, en las que están Listas ni en las cerradas.',
      table: {
        headers: ['Color', 'Condición'],
        rows: [
          ['Verde', 'Faltan 24 horas o más para la fecha prometida'],
          ['Amarillo', 'Faltan menos de 24 horas'],
          ['Rojo', 'La fecha prometida ya pasó'],
        ],
        caption: 'Niveles del semáforo de atraso',
      },
    },
    {
      text: '<b>Indicadores de Tiempo por Bahía</b> <br> Promedios calculados a partir del historial de estados, solo con las órdenes que llegaron a Listo, agrupados por bahía y filtrables por rango de fechas. Separar el tiempo detenido del efectivo permite distinguir cuánto de la demora se debe a esperas por la respuesta del cliente o por repuestos, y cuánto al trabajo en el taller. Esta información solo la visualiza el administrador.',
      table: {
        headers: ['Indicador', 'Cálculo'],
        rows: [
          ['Total', 'Desde el ingreso hasta que la orden queda Lista'],
          ['Detenido', 'Tiempo en los estados Presupuestado y Esperando repuesto'],
          ['Efectivo', 'Total menos el tiempo detenido'],
        ],
        caption: 'Indicadores de tiempo por bahía',
      },
    },
    {
      text: '<b>Borrado Lógico</b> <br> En lugar de eliminar un repuesto, mecánico, bahía o servicio, se marca el campo activo como False. Así se conservan las órdenes históricas que los referencian, protegidas con on_delete PROTECT. Los listados solo muestran los activos, el administrador puede ver los inactivos con el parámetro incluir_inactivos, y no se puede desactivar una bahía que tiene un vehículo en reparación.',
    },
    {
      text: '<b>Capa de Servicios</b> <br> Patrón que concentra las reglas de negocio en funciones de services.py en lugar de dejarlas dentro de las vistas. La vista queda delgada, solo recibe la petición, valida permisos y datos con el serializador, llama al servicio y responde. De esta manera la misma lógica se puede reutilizar desde distintos endpoints y probar de forma aislada.',
      table: {
        headers: ['Archivo', 'Responsabilidad'],
        rows: [
          ['models.py', 'Tablas y restricciones de la base de datos'],
          ['serializers.py', 'Forma y validación de los datos de entrada y salida'],
          ['services.py', 'Reglas de negocio y transacciones'],
          ['views.py', 'Recibe la petición, comprueba permisos y llama al servicio'],
          ['clientes.py', 'Llamadas HTTP hacia otros microservicios'],
          ['permissions.py', 'Permisos por rol y por objeto'],
          ['excepciones.py', 'Errores de negocio y formato de respuesta'],
          ['constantes.py', 'Estados, transiciones y parámetros del negocio'],
        ],
        caption: 'Organización de cada microservicio',
      },
    },
    {
      text: '<b>Formato Uniforme de Errores</b> <br> Un manejador de excepciones configurado en EXCEPTION_HANDLER convierte cualquier error en un JSON con las claves codigo, mensaje y detalle. Los errores de negocio son clases que heredan de ErrorNegocio, cada una con su estado HTTP y su código, como ORDEN_ABIERTA o SIN_STOCK. Así el frontend decide qué hacer según el código, por ejemplo recargar la orden ante VERSION_DESACTUALIZADA o pedir un motivo ante KILOMETRAJE_MENOR.',
    },
    {
      text: '<b>Control de Concurrencia</b> <br> Cuando 2 personas modifican el mismo registro a la vez, una puede pisar los cambios de la otra. Una transacción agrupa varias operaciones de modo que se confirmen todas o ninguna. Para evitar conflictos se combinan 2 estrategias.',
      table: {
        headers: ['Aspecto', 'Optimista', 'Pesimista'],
        rows: [
          [
            'Funcionamiento',
            'Cada orden tiene un campo version que se compara al guardar',
            'Se bloquea la fila con select_for_update dentro de transaction.atomic',
          ],
          [
            'Ante un conflicto',
            'Responde 409 y el usuario recarga los datos',
            'La segunda petición espera su turno',
          ],
          [
            'Uso en el proyecto',
            'Editar una orden desde la pantalla de detalle',
            'Cambiar estados y reservar stock',
          ],
        ],
        caption: 'Control de concurrencia optimista y pesimista',
      },
    },
    {
      text: '<b>Restricciones a Nivel de Base de Datos</b> <br> Reglas que la propia base de datos hace cumplir sin depender del código. Una UniqueConstraint con condition crea un índice único parcial que aplica solo a los registros que cumplen la condición. Son la última defensa en condiciones de carrera, dado que si 2 peticiones pasan la validación al mismo tiempo la base rechaza la segunda con IntegrityError, que el servicio traduce a un error de negocio.',
      table: {
        headers: ['Restricción', 'Regla'],
        rows: [
          ['una_orden_abierta_por_vehiculo', 'Un vehículo solo puede tener una orden no cerrada'],
          [
            'una_orden_en_bahia_a_la_vez',
            'Una bahía solo atiende una orden en reparación o control de calidad',
          ],
          [
            'CheckConstraint de precios',
            'Precios, descuentos y costo de revisión no pueden ser negativos',
          ],
          [
            'CheckConstraint de cantidades',
            'Las cantidades de repuestos y movimientos son al menos 1',
          ],
        ],
        caption: 'Restricciones definidas en los modelos',
      },
    },
    {
      text: '<b>Autenticación Remota</b> <br> Los servicios de órdenes e inventario no tienen una tabla de usuarios. En cada petición, su clase AutenticacionRemota envía el token de la cabecera Authorization al servicio de usuarios, que responde con el id, rol y nombre, y con ello se arma un objeto de usuario sin base de datos local. Si usuarios responde 401 se rechaza la petición, y si no responde se devuelve el error 503.',
      table: {
        headers: ['Aspecto', 'Token remoto', 'JWT'],
        rows: [
          ['Verificación', 'Consulta al servicio de usuarios', 'Firma comprobada localmente'],
          ['Revocación', 'Inmediata al eliminar el token', 'Recién al expirar'],
          ['Costo por petición', 'Una llamada de red adicional', 'Sin llamadas adicionales'],
          ['Dependencia', 'Requiere que usuarios esté disponible', 'No requiere'],
        ],
        caption: 'Comparación entre token remoto y JWT',
      },
    },
    {
      text: '<b>Clave Interna entre Servicios</b> <br> Los endpoints /api/interno/ son solo para la comunicación entre servicios. Requieren la cabecera X-Clave-Interna, cuyo valor se compara con INTERNAL_API_KEY mediante hmac.compare_digest, no usan autenticación de usuario y se excluyen de la documentación Swagger. Además, el gateway responde 403 a toda petición externa que empiece con /api/interno, por lo que solo se alcanzan desde la red interna de Docker.',
    },
    {
      text: '<b>Zona Horaria</b> <br> Con USE_TZ en True, Django guarda las fechas en UTC y las convierte a la zona configurada en TIME_ZONE, que en el proyecto es America/Lima, UTC-5 sin horario de verano. El frontend envía las fechas con el desfase -05:00 y las presenta con Intl.DateTimeFormat indicando la misma zona. En los indicadores se usa timezone.localdate para que un día se cuente según la hora de Lima y no la de UTC.',
    },
    {
      text: '<b>Comandos de Gestión Personalizados</b> <br> Son clases que heredan de BaseCommand y se ejecutan con python manage.py nombre, implementando su lógica en el método handle. El comando cargar_demo existe en cada servicio y borra los datos para cargar ejemplos, por lo que se niega a ejecutarse si DEBUG está desactivado. Se ejecutan en orden usuarios, inventario y órdenes, dado que este último consulta a los otros 2, y crea 6 órdenes en estados distintos para probar todo el flujo.',
    },
    {
      text: '<b>Pruebas con Mocks</b> <br> Un mock es un objeto que reemplaza a una dependencia durante la prueba. Con unittest.mock.patch se simulan las respuestas de los otros microservicios, como la reserva de stock, de modo que cada servicio se pruebe sin levantar a los demás. Con APIClient y force_authenticate se simula un usuario con determinado rol, y subTest permite recorrer varios casos dentro de una misma prueba.',
      table: {
        headers: ['Archivo de prueba', 'Qué verifica'],
        rows: [
          ['test_calculos.py', 'Totales con IGV, descuentos, rechazos y semáforo'],
          ['test_errores.py', 'Estado HTTP y código de cada error de negocio'],
          ['test_flujo.py', 'Aprobación, reserva, compensación, anulación, merma y permisos'],
          ['test_restricciones.py', 'Restricciones únicas de la base de datos'],
          ['test_stock.py', 'Reserva de todo o nada, devolución y merma en inventario'],
          [
            'test_login.py y test_interno.py',
            'Inicio de sesión, roles y verificación entre servicios',
          ],
          ['test_swagger.py', 'Esquema OpenAPI público sin rutas internas'],
        ],
        caption: 'Pruebas automatizadas del proyecto',
      },
    },
    {
      text: '<b>Interfaz del Proyecto</b> <br> El frontend se construye con React y Vite, combina librerías que cubren cada necesidad de la interfaz. shadcn/ui no se instala como dependencia, sino que sus componentes se copian dentro de src/components/ui para poder modificarlos, y se apoyan en Radix UI, que aporta el comportamiento accesible sin estilos.',
      table: {
        headers: ['Herramienta', 'Función'],
        rows: [
          ['Radix UI', 'Primitivas accesibles como diálogos, selects y pestañas, sin estilos'],
          ['shadcn/ui', 'Componentes copiados al proyecto y estilizados con Tailwind'],
          ['class-variance-authority', 'Define variantes de un componente, como tamaño o color'],
          ['Lucide', 'Íconos en formato SVG'],
          ['Sonner', 'Notificaciones breves tipo toast'],
          ['Recharts', 'Gráficos de barras para los indicadores por bahía'],
          ['Motion', 'Animaciones de aparición, contadores y desplazamiento'],
          ['Fontsource', 'Tipografías Hanken Grotesk y Fira Mono servidas desde el proyecto'],
        ],
        caption: 'Librerías de la interfaz',
      },
    },
    {
      text: '<b>Temas con Variables CSS</b> <br> Los colores se definen como variables CSS, como --background y --foreground, una vez para :root y otra para la clase .dark. La directiva @theme inline las conecta con Tailwind para usar clases como bg-background. En Tailwind 4 ya no se usa tailwind.config, sino que la configuración se escribe en el propio CSS. El tema se cambia agregando o quitando la clase dark en el elemento html y se recuerda en localStorage.',
    },
    {
      text: '<b>Rutas Protegidas</b> <br> Un componente de ruta revisa si hay sesión y, si no la hay, redirige a /login con Navigate. Recibe además un permiso opcional y, si el rol del usuario no lo tiene, lo envía a /ordenes. Se anidan unas dentro de otras con Outlet, de modo que un grupo de rutas comparta el mismo control. Esto solo mejora la experiencia, dado que la seguridad real la aplica el servidor al responder 401 o 403.',
    },
    {
      text: '<b>Interceptores de Axios</b> <br> Son funciones que se ejecutan en todas las peticiones o respuestas de una instancia de Axios. El de petición agrega la cabecera Authorization con el token guardado, excepto en las rutas públicas y de inicio de sesión. El de respuesta detecta un 401, borra la sesión y redirige a /login, evitando repetir ese código en cada pantalla.',
    },
    {
      text: '<b>Variables de Entorno en Vite y Datos Simulados</b> <br> Vite expone al código solo las variables que empiezan con VITE_, leídas con import.meta.env. Como pasan a formar parte del código que descarga el navegador, nunca deben contener secretos. VITE_API_URL indica la dirección del gateway, y VITE_DATOS_SIMULADOS en true hace que la carpeta api/simulados responda con datos locales, de manera que se puede mostrar la interfaz sin tener el backend encendido.',
    },
    {
      text: '<b>Debounce y Respuestas Vigentes</b> <br> El debounce espera un tiempo después de la última acción del usuario antes de ejecutar algo. En el buscador de órdenes se espera 300 ms tras dejar de escribir, limpiando el temporizador con la función de limpieza del useEffect, para no enviar una petición por cada letra. Además, una bandera vigente descarta las respuestas de búsquedas anteriores que lleguen tarde.',
    },
    {
      text: '<b>Animación Accesible</b> <br> Algunas personas activan en su sistema la preferencia de movimiento reducido. El hook useReducedMotion de Motion detecta dicha preferencia, y con ella se desactivan las animaciones de aparición, el parallax de las fotos y los contadores, mostrando directamente el resultado final. En la cinta de estados que se desplaza, la clase motion-reduce:animate-none cumple la misma función.',
    },
    {
      text: '<b>Estilos de Impresión</b> <br> La constancia de recepción se imprime con window.print(), que abre el diálogo del navegador para imprimir o guardar en PDF. La variante print: de Tailwind aplica estilos solo al imprimir, por ejemplo print:hidden oculta el menú y los botones. Un hook escucha los eventos beforeprint y afterprint para quitar la clase dark antes de imprimir y restaurarla después, de modo que el documento salga siempre con fondo claro.',
    },
    {
      text: '<b>Enlace Directo a WhatsApp</b> <br> Una dirección con el formato https://wa.me/numero?text=mensaje abre una conversación con el mensaje ya escrito. El número debe incluir el código del país, por lo que a los celulares de Perú de 9 dígitos se les antepone 51, y el mensaje se codifica con encodeURIComponent. Con ello recepción envía al cliente el enlace de seguimiento con un clic, y como alternativa se copia con navigator.clipboard.writeText dentro de un try-catch.',
    },
    {
      subtitle: 'Procedimiento',
    },
    {
      text: '1. Preparación del proyecto final <br> 2. Presentación del proyecto en clase <br> 3. Actualización del portafolio y del cuaderno de la asignatura',
      image: {
        src: 'assets/images/Semana15/Semana15Proyectos.png',
        alt: 'Lista de proyectos finales de la asignatura',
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
      title: '1. Proyecto Final de la Asignatura',
      subtitle:
        'Sistema de Órdenes de Servicio para Mecánica Automotriz Todo Racing con Microservicios Django y React',
      text: 'Se desarrolló un sistema web para llevar las órdenes de servicio del taller Mecánica Automotriz Todo Racing de El Tambo, Huancayo, donde recepción registra el vehículo por placa, el mecánico diagnostica y arma el presupuesto, el cliente lo aprueba desde un enlace en su celular y la orden avanza hasta la entrega. El backend se dividió en 3 microservicios Django REST Framework independientes, siendo usuarios para la autenticación por token y los roles, inventario para el catálogo de repuestos y los movimientos de stock, y ordenes para vehículos, clientes, mecánicos, bahías, servicios, seguimiento, indicadores y alertas. Cada uno cuenta con su propia base de datos PostgreSQL 16, Dockerfile y variables de entorno, y se orquestan con Docker Compose detrás de un API Gateway en Nginx que expone una única entrada /api/ y bloquea con 403 las rutas internas. La comunicación entre servicios se realiza con peticiones HTTP protegidas por la cabecera X-Clave-Interna, mientras que ordenes e inventario validan los tokens consultando al servicio de usuarios. Las órdenes siguen una máquina de estados con 12 estados, desde Recibido hasta Entregado, con línea de tiempo, semáforo de atraso y control de versión para evitar que 2 personas se pisen al editar. Se implementó la recepción con checklist, kilometraje y combustible, el presupuesto con repuestos y mano de obra con el IGV desglosado calculado con Decimal, la asignación de mecánico y bahía con una sola orden en reparación por bahía, y la reserva de stock de todo o nada con compensación en caso de fallos, junto con la devolución de sobrantes, el registro de mermas, la anulación con devolución de stock y la reversión de estados para el administrador. El cliente aprueba o rechaza cada ítem desde un enlace público con token aleatorio, validándose con los últimos 4 dígitos de su celular y con bloqueo tras 5 intentos fallidos. Además, se desarrollaron el historial de visitas por placa, la corrección de placas con auditoría, los indicadores de tiempo total, detenido y efectivo por bahía, las alertas de stock bajo, presupuestos sin respuesta y autos listos sin recoger, y la administración de catálogos con borrado lógico. Los errores tienen un formato uniforme con codigo, mensaje y detalle, y cada servicio publica su documentación con Swagger UI y su esquema OpenAPI. Se escribieron pruebas automatizadas con mocks para cálculos, errores, flujos entre servicios, restricciones de base de datos, stock, inicio de sesión y Swagger, y los comandos cargar_demo crean usuarios y 6 órdenes en estados distintos para demostrar el flujo completo.',
      image: {
        src: 'assets/images/Semana15/Semana15Proyecto.png',
        alt: 'Sistema de órdenes de servicio para Mecánica Automotriz Todo Racing con microservicios Django y React',
        side: 'right',
        tilt: 3,
      },
    },
    {
      text: 'El frontend se desarrolló con React, Vite, Tailwind CSS 4 y shadcn/ui, con inicio de sesión, lista y tablero de órdenes con búsqueda, formulario de recepción, detalle de la orden, constancia imprimible, historial del vehículo, alertas, indicadores con gráfico de barras, catálogos, tema claro y oscuro, animaciones que respetan la preferencia de movimiento reducido, diseño responsive y un modo de datos simulados para mostrar la interfaz sin el backend.',
      image: {
        src: 'assets/images/Semana15/Semana15Proyecto2.png',
        alt: 'Sistema de órdenes de servicio para Mecánica Automotriz Todo Racing con microservicios Django y React',
        side: 'left',
        tilt: -3,
      },
    },
    {
      chip: 'Resultados',
    },
    {
      title: '1. Proyecto Final de la Asignatura',
      text: 'Enlace en <a href="https://github.com/E5gar/ProyectoFinalAsignaturaDAW" target="_blank">GitHub</a> <br> Enlace desplegado en <a href="https://proyectofinalasignaturadaw.pages.dev" target="_blank">Cloudflare Pages</a> <br> Backend de microservicios en Render: <a href="https://todo-racing-gateway.onrender.com/salud/" target="_blank">Gateway</a>, <a href="https://todo-racing-usuarios.onrender.com/api/salud/" target="_blank">Usuarios</a>, <a href="https://todo-racing-inventario.onrender.com/api/salud/" target="_blank">Inventario</a> y <a href="https://todo-racing-ordenes.onrender.com/api/salud/" target="_blank">Órdenes</a>',
      image: {
        src: 'assets/images/Semana15/Semana15Orden.png',
        alt: 'Órden de servicio del sistema de Mecánica Automotriz Todo Racing',
        side: 'left',
        tilt: -4,
      },
      pdf: {
        src: 'assets/files/Semana15/Caso 18 - Sistema de Órdenes de Servicio, Diagnóstico y Seguimiento para Talleres Mecánicos - Gago Uribe y Huamanlazo Pariona.pdf',
      },
    },
    {
      chip: 'Reflexión',
    },
    {
      title: '¿Qué aprendió?',
      text: 'En esta semana aprendí a aplicar lo visto durante el curso en un proyecto, partiendo del diseño de un sistema para un taller mecánico. Comprendí cómo modelar el recorrido de una orden como una máquina de estados, donde las transiciones permitidas se definen en un diccionario de constantes y los estados con reglas propias, como presupuestar, aprobar o entregar, tienen su propia acción en lugar del cambio de estado genérico. Aprendí a repartir las responsabilidades en capas, dejando las reglas de negocio en services.py y las vistas solo para recibir la petición, validar permisos y responder, así como a controlar la concurrencia combinando el campo version como bloqueo optimista con select_for_update dentro de transaction.atomic como bloqueo pesimista. Entendí que las restricciones de la base de datos, como los índices únicos parciales que impiden dos órdenes abiertas por vehículo o 2 autos en una misma bahía, son la última defensa en condiciones de carrera. En la comunicación entre microservicios aprendí la autenticación remota, donde cada servicio valida el token consultando al de usuarios, la clave interna con hmac.compare_digest y el bloqueo de /api/interno en el gateway, además de la reserva de stock de todo o nada con compensación cuando algo falla después de reservar. Asimismo, aprendí a calcular cantidades monetarias con Decimal y ROUND_HALF_UP, desagregando el IGV a partir de precios que ya lo incluyen, a proteger un código de 4 dígitos contra fuerza bruta limitando los intentos y bloqueando la orden, y a usar el borrado lógico para conservar el historial. En el frontend comprendí el uso de shadcn/ui con Radix UI, las variables CSS para el tema claro y oscuro con Tailwind 4, las rutas protegidas con Navigate y Outlet, los interceptores de Axios, el debounce en el buscador, la accesibilidad de las animaciones con useReducedMotion y los estilos de impresión para la constancia. Finalmente, aprendí a probar cada servicio sin levantar a los demás usando mocks, y a preparar datos simulados para exponer el proyecto.',
    },
    {
      title: '¿Cómo aprendió?',
      text: 'En esta semana no hubo clases teóricas, sino la presentación del proyecto final de la asignatura. Para ello se partió de un caso real del taller Mecánica Automotriz Todo Racing, y se aplicaron los contenidos de las semanas anteriores, como React con hooks, Django con DRF, autenticación por token, Docker Compose y microservicios. El proyecto ha sido contruído por partes, primero los 3 servicios con sus bases de datos y el gateway, luego las reglas del negocio y finalmente las pantallas en React. Se resolvieron los problemas que fueron apareciendo como evitar 2 órdenes abiertas para un mismo vehículo o reservar el stock sin descontar a medias, apoyándose en las restricciones de la base de datos y en las pruebas automatizadas. Se verificó el funcionamiento ejecutando los tests de cada servicio, probando los endpoints desde Swagger UI y recorriendo el flujo completo con los datos que carga el comando cargar_demo. Antes de exponer se ensayó la demostración y se documentó el proyecto con la arquitectura, roles, API e instrucciones para levantarlo.',
    },
    {
      title: 'Bibliografía',
      table: {
        headers: ['N°', 'Título', 'Tipo'],
        rows: [
          [
            '01',
            '<a href="https://google.github.io/building-secure-and-reliable-systems/raw/pr01.html" target="_blank">Building Secure and Reliable Systems</a> - Heather Adkins, Betsy Beyer, Paul Blankinship, Piotr Lewandowski, Ana Oprea y Adam Stubblefield (2020)',
            'Libro',
          ],
          [
            '02',
            '<a href="https://use-the-index-luke.com/" target="_blank">Use The Index, Luke: A Guide to Database Performance</a> - Markus Winand',
            'Libro',
          ],
          [
            '03',
            '<a href="https://opentextbc.ca/dbdesign01/" target="_blank">Database Design (2nd Edition)</a> - Adrienne Watt y Nelson Eng (2014)',
            'Libro',
          ],
          [
            '04',
            '<a href="https://domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf" target="_blank">Domain-Driven Design Reference: Definitions and Pattern Summaries</a> - Eric Evans (2015)',
            'Manual',
          ],
          [
            '05',
            '<a href="https://aosabook.org/en/index.html" target="_blank">The Architecture of Open Source Applications, Volume II: Structure, Scale, and a Few More Fearless Hacks</a> - Amy Brown y Greg Wilson (2012)',
            'Libro',
          ],
        ],
        caption: '',
      },
    },
  ],
};
