<div align="center">

**ESCUELA SUPERIOR FRANCISCANA ESPECIALIZADA – AGAPE**

# ESCUELA SUPERIOR FRANCISCANA ESPECIALIZADA / AGAPE

**CARRERA:** Técnico en Ingeniería de Desarrollo de Software  
**MÓDULO:** Implementación de Sistemas Informáticos  
**TÍTULO:** Manual de Usuario del Sistema GeoVibes (Usuario y Administrador)

**ESTUDIANTE(S):**  
- Franklin Alberto Perez Ceren 100%
- Bayron Antonio Díaz Campos 100%
- Joselin Esmeralda Herrera Flores 100%
- Wendy Michelle Flores Henriquez 100%

**DOCENTE:** Lic. Gerber Alexis Gómez Hidalgo  
**FECHA DE PRESENTACIÓN:** 30/11/2026 | **CICLO:** 04/2026

</div>

---

<div align="center">

### GUÍA OFICIAL DE OPERACIÓN Y ADMINISTRACIÓN  
# Manual de Usuario — Sistema GeoVibes
*Plataforma Web y Móvil de Turismo Cultural e Itinerarios de América*

**Explorar Países · Cultura y Lugares · Favoritos y Ruta · Servidor y Red**  
*Perfiles Usuario y Administrador · Versión 1.0 · 2026*

</div>

---

## Presentación del Manual

El presente **Manual de Usuario del Sistema GeoVibes** constituye la guía oficial de consulta y operación para los viajeros que consultan destinos turísticos desde la aplicación Web y móvil Android, así como para el personal encargado de la administración técnica de la plataforma en Windows Server con IIS y Microsoft SQL Server.

### Ficha técnica del documento

| Campo | Detalle |
| :--- | :--- |
| **Nombre del sistema** | GeoVibes — Plataforma Turística y Cultural de América (Web y Móvil) |
| **Tipo de documento** | Manual de Usuario (Usuario y Administrador) |
| **Versión** | 1.0 |
| **Fecha de emisión** | 30 de noviembre de 2026 |
| **Institución** | Escuela Superior Franciscana Especializada / AGAPE (ESFE – AGAPE) |
| **Carrera / Módulo** | Técnico en Ingeniería de Desarrollo de Software · Implementación de Sistemas Informáticos |
| **Dirigido a** | Viajeros / usuarios finales (Usuario) y responsable técnico (Administrador) |
| **Elaborado por** | Franklin Alberto Perez Ceren, Bayron Antonio Díaz Campos, Joselin Esmeralda Herrera Flores y Wendy Michelle Flores Henriquez |
| **Enlace del proyecto** | `https://glandular-alfalfa-jester.ngrok-free.dev` (`www.geovibes.abrdns.com`) |

### Control de versiones

| Versión | Fecha | Responsable | Descripción del cambio |
| :---: | :---: | :--- | :--- |
| **1.0** | 30/11/2026 | Equipo GeoVibes | Emisión inicial y revisión final del Manual de Usuario para perfiles Usuario y Administrador. |

---

## Índice

| Sección | Página |
| :--- | :---: |
| **1. Introducción** | 5 |
| 1.1 Propósito del manual | 5 |
| 1.2 Objetivos | 5 |
| 1.3 A quién va dirigido | 5 |
| 1.4 Qué es GeoVibes | 5 |
| 1.5 Requerimientos del sistema | 6 |
| 1.6 Cómo leer este manual | 6 |
| **2. Desarrollo** | 7 |
| 2.1 Parte A. Manual del usuario | 7 |
| 2.1.1 Antes de empezar | 7 |
| 2.1.2 Iniciar sesión y registro de cuenta | 7 |
| 2.1.3 Explorar el catálogo de países | 9 |
| 2.1.4 Consultar ficha del país y lugares turísticos | 10 |
| 2.1.5 Gestionar Favoritos, Mi Ruta y Perfil | 11 |
| 2.1.6 Problemas frecuentes del usuario | 13 |
| 2.2 Parte B. Manual del administrador | 14 |
| 2.2.1 Perfil de Administrador y opciones de cuenta | 14 |
| 2.2.2 Instalar y desplegar el sistema en el servidor | 15 |
| 2.2.3 Seguridad y buenas prácticas | 20 |
| 2.2.4 Problemas frecuentes del administrador | 20 |
| **3. Conclusiones** | 22 |
| **4. Anexos** | 23 |
| Anexo A. Glosario | 23 |
| Anexo B. Parámetros del sistema | 24 |

---

## 1. Introducción

### 1.1 Propósito del manual
Este manual explica, paso a paso, cómo utilizar **GeoVibes** en Web y Android y cómo desplegarlo y administrarlo sobre IIS 10 y SQL Server en `SRV-WSERVER-2026`.

### 1.2 Objetivos
**Objetivo general:** Proporcionar una guía clara, estructurada y práctica para la operación diaria de la plataforma turística GeoVibes y su puesta en marcha en el servidor.

**Objetivos específicos:**
- Guiar al **usuario** en inicio de sesión, exploración de 23 países, cultura, lugares turísticos, Favoritos y Mi Ruta.
- Orientar al **administrador** sobre el rol `Admin` en la app y el despliegue oficial en IIS 10, ASP.NET Core 8 y SQL Server.
- Documentar la configuración segura de red Host-Only, ClouDNS y túnel permanente `ngrok`.
- Facilitar la resolución rápida de incidencias frecuentes.

### 1.3 A quién va dirigido
| Perfil | Qué hace con el sistema | Dónde leer |
| :--- | :--- | :--- |
| **Usuario (Viajero)** | Explora países y lugares, guarda Favoritos, construye Mi Ruta y edita su perfil. | Parte A (sección 2.1) |
| **Administrador** | Publica API .NET 8 y Expo Web, administra IIS, SQL Server, ClouDNS y túnel `ngrok`. | Parte B (sección 2.2) |

### 1.4 Qué es GeoVibes
Plataforma turística de América integrada por: Aplicación Web y Android (Expo / React Native), API GeoVibes (.NET 8 en IIS 10 + túnel `ngrok`) y base de datos Microsoft SQL Server (`GeoVibesDB`).

![Figura 1. Arquitectura general de GeoVibes](evidencias/manual_usuario/fig01_arquitectura.png)

### 1.5 Requerimientos del sistema
- **Cliente Web / Android:** Android 8.0+ (2 GB RAM, 100 MB libres) o navegador Web moderno con conexión a Internet.
- **Servidor (Administrador):** Windows Server 2022 Standard (2 vCPUs, 4 GB RAM), IIS 10.0, ASP.NET Core 8.0 Hosting Bundle (`net8.0`), Microsoft SQL Server (puerto `1433`) y `ngrok`.

### 1.6 Cómo leer este manual
Las capturas contienen círculos rojos numerados alineados con su descripción, pasos secuenciales y recuadros de **Consejo**, **Nota** e **Importante**.

---

## 2. Desarrollo

### 2.1 Parte A. Manual del usuario

#### 2.1.1 Antes de empezar
Acceda a `https://glandular-alfalfa-jester.ngrok-free.dev` o abra la app Android con su correo y contraseña.

> **Consejo.** Si el navegador muestra la pantalla previa de confirmación de `ngrok`, presione **Visit Site** para abrir GeoVibes.

#### 2.1.2 Iniciar sesión y registro de cuenta
![Figura 2. Pantalla de inicio de sesión](evidencias/manual_usuario/fig02_login.png)

1. **Correo electrónico:** escriba la dirección de correo registrada para su cuenta.
2. **Contraseña e ícono del ojo:** ingrese su clave secreta; toque el ojo para verificar lo escrito.
3. **Iniciar Sesión:** valida sus credenciales contra la API y abre la pestaña Explorar.
4. **Regístrate:** abre el formulario para crear una cuenta nueva de viajero.

#### 2.1.3 Explorar el catálogo de países
![Figura 3. Pantalla Explorar](evidencias/manual_usuario/fig03_explorar.png)

1. **Buscador de países:** escriba el nombre del país para filtrar el catálogo en tiempo real.
2. **Filtros de región:** filtran por Todos, Norteamérica, Centroamérica, Sudamérica o Caribe.
3. **Tarjeta de país:** muestra la bandera oficial; tóquela para abrir la ficha cultural.
4. **Nombre y subregión:** identifica el país y su región geográfica dentro de América.
5. **Barra de navegación inferior:** cambia entre Explorar, Favoritos, Mi Ruta y Perfil.

![Figura 4. Flujo principal del usuario](evidencias/manual_usuario/fig04_flujo_usuario.png)

> **Importante.** Favoritos y Mi Ruta se sincronizan en tiempo real con SQL Server; mantenga conexión activa a Internet.

#### 2.1.4 Consultar ficha del país y lugares turísticos
![Figura 5. Detalle del país](evidencias/manual_usuario/fig05_detalle_pais.png)

1. **Botón Volver:** regresa al catálogo principal de países (Explorar).
2. **Botón Favorito (corazón):** marca o desmarca el país en la lista personal Mis Favoritos.
3. **Tarjetas Capital, Moneda y Ave:** resumen oficial con la capital, moneda y ave nacional del país.
4. **Sección Cultura:** detalla gastronomía, música, patrimonio histórico y dato curioso.
5. **¡Explorar [País]!:** abre el listado completo de lugares turísticos del país elegido.
6. **Agregar a Mi Ruta:** registra el país en el itinerario personal del viajero (Mi Ruta).

![Figura 6. Lugares turísticos del país](evidencias/manual_usuario/fig06_lugares.png)

1. **Botón Volver:** regresa a la ficha cultural del país seleccionado.
2. **Fotografía del destino:** imagen representativa del atractivo turístico cargado desde la API.
3. **Ícono de categoría:** representación gráfica rápida del tipo de destino turístico.
4. **Ubicación y etiqueta:** indica la ciudad/departamento y la categoría (Naturaleza, Historia, Playa…).
5. **Descripción breve:** reseña informativa para orientar al visitante antes de viajar.

#### 2.1.5 Gestionar Favoritos, Mi Ruta y Perfil
![Figura 7. Mis Favoritos](evidencias/manual_usuario/fig07_favoritos.png)

1. **Bandera del país:** miniatura de la bandera del país guardado como favorito.
2. **Nombre y fecha:** indica el país y la fecha en que fue agregado a favoritos.
3. **Botón eliminar (papelera):** quita el país de Mis Favoritos tras confirmar la acción.
4. **Barra inferior:** resalta en azul la pestaña Favoritos activa.

![Figura 8. Mi Ruta](evidencias/manual_usuario/fig08_miruta.png)

1. **Contador de destinos:** muestra cuántos destinos planeados o visitados tiene la ruta.
2. **Número de parada:** badge azul con el orden secuencial del país dentro del itinerario.
3. **Capital y fecha:** detalla la capital del país y la fecha registrada en Mi Ruta.
4. **Quitar de Mi Ruta:** elimina el destino del itinerario personal previa confirmación.

#### 2.1.6 Problemas frecuentes del usuario
| Problema | Qué hacer |
| :--- | :--- |
| No puedo iniciar sesión | Verifique correo y contraseña con el ícono del ojo y su conexión a Internet. |
| No cargan países ni banderas | Confirme conexión Wi-Fi/datos y presione *Visit Site* si aparece el aviso de `ngrok`. |
| No encuentro un país | Active el filtro **Todos** y limpie el cuadro de búsqueda. |
| Favoritos o Mi Ruta vacíos | Inicie sesión antes de marcar corazones o agregar destinos a su ruta. |

---

### 2.2 Parte B. Manual del administrador

#### 2.2.1 Perfil de Administrador y opciones de cuenta
![Figura 9. Mi Perfil Administrador](evidencias/manual_usuario/fig09_perfil_admin.png)

1. **Avatar e identidad:** muestra inicial del usuario, nombre completo y correo electrónico activo.
2. **Insignia de rol:** identifica el nivel de acceso asignado: Administrador o Viajero.
3. **Editar Perfil:** permite actualizar nombre, país de origen, foto y contraseña.
4. **Panel de Admin:** botón habilitado cuando la sesión tiene rol Administrador.
5. **Ajustes:** abre el selector de idioma (Español, English, Português) y Acerca de.
6. **Cerrar Sesión:** limpia el token JWT local y regresa a la pantalla de inicio de sesión.

#### 2.2.2 Instalar y desplegar el sistema en el servidor
1. Publicar `GeoVibes.API` en modo Release y exportar Expo Web:
```powershell
dotnet publish .\GeoVibes.API\GeoVibes.API.csproj -c Release -o "C:\inetpub\wwwroot\geovibes-api"
npx expo export --platform web --output-dir "C:\inetpub\wwwroot"
```
![Figura 10. Publicación Release](evidencias/manual_usuario/fig10_ps_publish.png)
![Figura 11. Artefactos y web.config](evidencias/manual_usuario/fig11_ps_webconfig.png)
2. Verificar scripts SQL en `Paquete_Despliegue_GeoVibes\database` (`GeoVibesDB_Full.sql`, `GeoVibesDB_Sync_Patch.sql`, `GeoVibesDB_Update_Cultura.sql`) y reemplazar credenciales en `appsettings.Production.json` por `<PASSWORD>`.
3. Instalar **ASP.NET Core 8.0 Hosting Bundle** en `SRV-WSERVER-2026` y ejecutar `iisreset`.
4. Crear pool `GeoVibesPool` (`No Managed Code`), subaplicación `/api` y aplicar permisos `icacls` de lectura/ejecución en la raíz y modificación en `logs`.
5. Cargar `GeoVibesDB_Full.sql` en SQL Server (puerto `1433`, usuario `usr_sistema`) y verificar puertos `80` y `1433`.
![Figura 12. Scripts SQL y puertos](evidencias/manual_usuario/fig12_ps_db_ports.png)
6. Verificar CNAME en ClouDNS (`www.geovibes.abrdns.com`), iniciar túnel `ngrok` hacia `http://192.168.56.101:80` y validar respuesta `200 OK` en `/api/api/paises`.
![Figura 13. Verificación DNS ClouDNS](evidencias/manual_usuario/fig13_dns_cloudns.png)
![Figura 14. Prueba API y ngrok](evidencias/manual_usuario/fig14_ps_api_ngrok.png)
![Figura 15. Inspector ngrok 200 OK](evidencias/manual_usuario/fig15_ngrok_inspector.png)

#### 2.2.3 Seguridad y buenas prácticas
- Contraseñas cifradas con **BCrypt** y sesiones autenticadas con **JWT**.
- Secretos (`.env.ngrok`, `.env.cloudns`, `<PASSWORD>`) fuera del código fuente.
- Mínimo privilegio en SQL (`usr_sistema`) y permisos IIS (`IIS APPPOOL\GeoVibesPool`).
- Puerto `1433` aislado en la red Host-Only `192.168.56.0/24`; exposición pública exclusivamente por HTTPS `ngrok`.

#### 2.2.4 Problemas frecuentes del administrador
| Problema | Causa probable | Solución |
| :--- | :--- | :--- |
| Error HTTP 500.19 / 500.30 | Falta Hosting Bundle .NET 8 o fallo en `web.config`. | Instalar ASP.NET Core 8 Hosting Bundle, ejecutar `iisreset` y revisar `logs\stdout`. |
| Error 403 en `/api/paises` | Subaplicación IIS `/api` + rutas internas `/api/...`. | Usar `/api/api/paises`. |
| Sin conexión SQL 1433 | Servicio detenido o firewall. | Probar `Test-NetConnection 192.168.56.101 -Port 1433`. |
| Túnel público caído | `ngrok` o VM apagados. | Iniciar VM e iniciar `ngrok http --url=glandular-alfalfa-jester.ngrok-free.dev http://192.168.56.101:80`. |

---

## 3. Conclusiones
GeoVibes integra la experiencia Web y Android con una arquitectura .NET 8, IIS 10 y SQL Server estable y segura, documentada paso a paso para usuarios finales y administradores.

---

## 4. Anexos

### Anexo A. Glosario
API, Application Pool, BCrypt, ClouDNS, CNAME, Endpoint, Expo Web, Hosting Bundle, Host-Only, IIS, JWT, ngrok, PowerShell, SQL Server y Variable de entorno.

### Anexo B. Parámetros del sistema
| Componente | Valor configurado |
| :--- | :--- |
| **Servidor** | `SRV-WSERVER-2026` (Windows Server 2022 · `192.168.56.101`) |
| **IIS / Subaplicación** | `Default Web Site` (`C:\inetpub\wwwroot`) + `/api` (`GeoVibesPool`) |
| **Base de datos** | Microsoft SQL Server, puerto `1433`, base `GeoVibesDB`, usuario `usr_sistema` |
| **DNS / Túnel** | `www.geovibes.abrdns.com` → `https://glandular-alfalfa-jester.ngrok-free.dev` |
| **Endpoint verificado** | `GET /api/api/paises` (`200 OK`, 23 países) |
