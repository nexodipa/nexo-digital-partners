# Nexo Digital Partners

**Featured working demo — [Nexo Catalog Check](https://nexodipa.github.io/nexo-digital-partners/products/catalog-check/)** | CSV data quality for procurement and catalog operations. Choose **EN → Fictional sample → Review catalog**. Eight fictional records yield three valid rows and five flagged rows (including duplicate SKUs, missing price, invalid stock and formula-like text). No registration; validation is performed in your browser and the original file is unchanged. This is a reproducible portfolio example, not a client result or ERP integration.

[One-minute walkthrough, source and validation evidence →](products/catalog-check/README.md) · [Discuss your workflow](https://nexodipa.github.io/nexo-digital-partners/#contacto)

**Webs y herramientas digitales para resolver un paso concreto del trabajo.** Nexo ayuda a profesionales y pequeños negocios a presentar una oferta, ordenar un catálogo o diseñar cómo atender consultas repetidas. Primero se acuerda el alcance; después se construye una versión que se pueda probar.

[**Probar el piloto para gimnasios →**](https://nexodipa.github.io/nexo-digital-partners/pilotos/gimnasios/) · [**Probar Nexo Catalog →**](https://nexodipa.github.io/nexo-digital-partners/products/catalog-check/) · [Nexo Brief](https://nexodipa.github.io/nexo-digital-partners/products/brief-kit/) · [Solicitar una propuesta](https://nexodipa.github.io/nexo-digital-partners/#contacto) · [Recursos en Gumroad](https://nexodigitalpartners.gumroad.com/)

**Por dónde empezar:** si trabajas con inventarios, prueba Catalog con un CSV de ejemplo para detectar SKU duplicados y valores que no cumplen las reglas. Si gestionas un gimnasio, abre el piloto para ver cómo se recoge una solicitud de clase de prueba y cuándo se deriva a una persona. El piloto usa datos ficticios: no envía mensajes ni reserva clases reales.

*English: Browse-first demos for small businesses: validate a product CSV, outline a project, or simulate a gym enquiry before integrating any real system.*

![Captura real del sitio de Nexo Digital Partners](social/marketplaces/nexo-web-workana.png)

Proyecto propio. La captura muestra la web; el monograma de su cabecera es una ilustracion de marca, no una fotografia de nuestras instalaciones. [Procedencia de los activos](assets/brand/ASSETS.md).

## En 60 segundos

**Problema.** Un profesional o un negocio pequeno pierde consultas porque su web no explica la oferta, su catalogo vive en hojas sueltas o nadie responde a tiempo por WhatsApp.

**Que hay aqui.** Un sitio comercial, dos herramientas que se prueban en el navegador y siete pilotos de asistente de WhatsApp.

**Probar sin registrarte.**

- [Sitio comercial](https://nexodipa.github.io/nexo-digital-partners/), en doce idiomas.
- [Nexo Brief](https://nexodipa.github.io/nexo-digital-partners/products/brief-kit/): ordena objetivo, publico y alcance de un proyecto.
- [Nexo Catalog](https://nexodipa.github.io/nexo-digital-partners/products/catalog-check/): revisa un CSV de productos.
- [Pilotos de WhatsApp](https://nexodipa.github.io/nexo-digital-partners/pilotos/): siete rubros, con conversacion simulada y datos ficticios.

**Decisiones tecnicas.**

- Sitio estatico, sin backend de captacion ni compilacion: menos piezas que desplegar y mantener.
- Las dos herramientas procesan los datos en el navegador; el contenido no viaja a Nexo.
- Cada publicacion pasa controles de traducciones, textos de oferta y paquete descargable; si uno falla, esa revision no se despliega.
- Los textos de los doce idiomas se auditan: una cadena sin traducir detiene el despliegue.

## Herramientas que puedes probar

[Casos de proyecto ES / EN: problema, solucion, demo y limites](launch/portfolio-cases.md).

| Herramienta | Para que sirve | Probar y revisar |
| --- | --- | --- |
| Nexo Brief | Ordenar objetivo, publico, alcance y entregables. Interfaz ES/EN, guardado manual, importacion JSON y exportaciones JSON/Markdown. | [Abrir](https://nexodipa.github.io/nexo-digital-partners/products/brief-kit/) / [Descarga gratuita con aportacion opcional](https://nexodigitalpartners.gumroad.com/l/nexo-brief) / [Codigo y guia](products/brief-kit/) |
| Nexo Catalog | Revisar un CSV de productos: columnas asignables, precios, existencias, SKU duplicados e informes exportables. Interfaz ES/EN. | [Abrir](https://nexodipa.github.io/nexo-digital-partners/products/catalog-check/) / [Codigo y guia](products/catalog-check/) |

Ambas herramientas trabajan con datos locales en el navegador. No envian el contenido de las fichas o CSV a Nexo. La version alojada genera las solicitudes web normales al proveedor de alojamiento. No introduzcas contrasenas, datos clinicos ni informacion sensible; las exportaciones no estan cifradas.

Nexo Catalog usa Papa Parse, no IA ni OCR, y no esta integrado con un ERP. Nexo Brief no incluye consultoria ni desarrollo a medida. Su opcion de impresion depende del navegador; la salida PDF paginada sigue pendiente de comprobacion.

## Servicios con alcance definido

[Solicitar una propuesta directa a Nexo](https://nexodipa.github.io/nexo-digital-partners/#contacto). Indica qué ofreces y qué quieres que haga la persona al llegar a la página. Antes de empezar acordamos secciones, idioma, revisiones y plazo por escrito.

- Landing pages y webs profesionales para presentar una oferta y recibir consultas.
- Formularios, catalogos, dashboards y microaplicaciones para un flujo concreto.
- Arquitectura de contenido y experiencias multilingues, con idiomas y revision acordados.
- Kits manuales de trabajo con IA; integraciones y ejecucion automatica se cotizan aparte.

Las opciones de servicio, ejemplos y contacto estan en el [sitio comercial](https://nexodipa.github.io/nexo-digital-partners/#planes). Dominio, alojamiento, servicios externos y mantenimiento se acuerdan por separado. [Entregables, exclusiones y criterios de aceptacion](launch/service-offers.md).

Los trabajos del portafolio son proyectos propios o prototipos identificados como tales. No se presentan como encargos de clientes, testimonios ni pruebas de ventas. No garantizamos trafico, posicionamiento o resultados comerciales. Las ideas investigadas en [GitHub y Hugging Face](launch/research.md) se distinguen de las funciones implementadas.

## Sitio comercial

HTML, CSS y JavaScript estaticos, sin backend de captacion ni compilacion. El formulario prepara un mensaje para que el visitante lo revise y decida enviarlo por WhatsApp o correo; no envia la solicitud automaticamente.

Selector en doce idiomas: ES, EN, DE, FR, PT, IT, RU, CS, ZH, JA, HE y AR. Hebreo y arabe usan RTL. Los doce idiomas pertenecen al sitio comercial: las dos herramientas tienen interfaz ES/EN.

## Ejecutar y comprobar

Abre `index.html` para el sitio, o `products/brief-kit/index.html` y `products/catalog-check/index.html` para las herramientas. Conserva sus archivos y carpetas de recursos.

Las comprobaciones siguientes usan Node.js y Python 3, sin instalar paquetes adicionales:

```sh
python scripts/audit-localization.py
node scripts/test-offer-copy.cjs
node scripts/test-brief.cjs
node scripts/test-catalog.cjs
python -B scripts/test_brief_package.py
python scripts/check_brief_package.py
```

La auditoria de traducciones acepta `--node /ruta/al/ejecutable` cuando Node no esta en PATH. El control del ZIP compara todos sus archivos con `products/brief-kit/`, rechaza archivos faltantes, inesperados, duplicados o diferentes y no extrae ni ejecuta el contenido.

Estas pruebas cubren reglas de datos, traducciones, recursos y coherencia del paquete; no sustituyen una revision visual o una prueba de compra. Las comprobaciones de navegador y sus limites estan en [el registro de lanzamiento](launch/STATUS.md), incluyendo [contacto y recurso gratuito](launch/brief-contact-verification-2026-09-15.md) y [revision CSV](launch/catalog-verification-2026-09-13.md).

Para regenerar el ZIP, `scripts/package-brief.cjs` requiere JSZip. Su resultado es `products/nexo-brief-v1.zip`; despues se debe ejecutar el control del paquete. Actualizar este repositorio no reemplaza automaticamente el archivo ya cargado en Gumroad.

## Publicacion y estructura

El [workflow de GitHub Pages](.github/workflows/pages.yml) ejecuta los controles antes de publicar `main`. Si falla uno, no se despliega esa revision.

| Ruta | Contenido |
| --- | --- |
| `index.html`, `styles.css`, `script.js` | Sitio comercial y formulario de solicitud |
| `translations.js`, `studio-copy.js`, `locale-completion.js` | Catalogos y textos activos de los doce idiomas |
| `products/` | Herramientas, guias y paquete descargable |
| `assets/` | Identidad, capturas propias y bibliotecas locales |
| `scripts/` | Controles y utilidades de empaquetado |
| `launch/` | Alcances, evidencia de pruebas y estado real del lanzamiento |
| `social/` | Publicaciones, enlaces verificados y borradores identificados |

Los scripts historicos `verify-site.cjs` y `capture-portfolio.cjs` requieren configuracion de navegador y, para algunas capturas, proyectos vecinos. No forman parte del despliegue automatico ni demuestran por si solos el estado actual del sitio.

## Activos y componentes

Lucide conserva su [licencia incluida](assets/vendor/lucide-LICENSE), al igual que [Papa Parse](products/catalog-check/vendor/LICENSE). Las condiciones de uso de Nexo Brief estan en [su guia](products/brief-kit/README.md). No se ha aplicado una licencia general de codigo abierto a la marca ni al conjunto del repositorio.

[LinkedIn](https://www.linkedin.com/company/nexo-digital-partners-ec/) · [Facebook](https://www.facebook.com/profile.php?id=61591254974802)
