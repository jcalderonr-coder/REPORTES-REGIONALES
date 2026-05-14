# PRD — Aplicativo de Ajuste Inteligente de Precios Regionales

## 1. Nombre del producto

**Aplicativo de Ajuste Inteligente de Precios Regionales**

---

## 2. Objetivo

Construir un aplicativo web que permita cargar una **BASE A** de solicitudes de ajuste de precios y generar una **BASE B calculada**, aplicando las reglas del mapeo adjunto.

El sistema debe permitir visualizar, validar, editar y guardar propuestas de precios por artículo, sucursal, competencia y segmento, replicando las columnas calculadas de la BASE B con sus fórmulas originales, mientras que las columnas no calculadas deben obtenerse mediante consultas, homologaciones y cruces de información.

---

## 3. Contexto del proceso

El usuario parte de una **BASE A** de entrada. Con dicha base, el aplicativo debe construir una **BASE B**.

La BASE B debe tomar dos tipos de información:

1. **Columnas calculadas:** deben replicarse con lógica equivalente a las fórmulas originales de la BASE B.
2. **Columnas no calculadas:** deben llenarse mediante consultas a catálogos, bases auxiliares, tablas locales o futuras conexiones SQL/API.

La interfaz debe parecerse al diseño HTML/Stitch adjunto, mostrando filtros superiores y una tabla editable de precios, márgenes, topes, sucursal, competencia y ticket.

---

## 4. Problema a resolver

Actualmente el ajuste de precios depende de archivos Excel complejos, fórmulas manuales, validaciones dispersas y revisión visual en tablas extensas.

Esto genera:

- Riesgo de errores en fórmulas.
- Pérdida de trazabilidad.
- Dificultad para entender el origen de cada dato.
- Edición manual de precios sin control.
- Validaciones lentas.
- Poca claridad para el usuario de precios.
- Dependencia fuerte de una plantilla Excel.

El aplicativo debe convertir ese proceso en una herramienta controlada, visual, auditable y preparada para integrarse posteriormente con bases de datos o APIs.

---

## 5. Usuarios

### Usuario principal

**Equipo de precios / Scrum team de precios**

### Usuarios secundarios

- BRM.
- Analista de precios.
- Líder de transformación.
- Equipo de desarrollo.
- Usuario autorizador o validador de precios.

---

## 6. Alcance funcional

El aplicativo debe permitir:

1. Cargar archivo **BASE A**.
2. Leer columnas de la plantilla de carga.
3. Validar estructura y tipos de datos.
4. Generar una tabla tipo **BASE B**.
5. Replicar columnas calculadas usando las fórmulas de BASE B.
6. Consultar columnas no calculadas desde catálogos, tablas o fuentes simuladas/configurables.
7. Mostrar una interfaz similar al diseño Stitch/HTML adjunto.
8. Permitir filtros por:
   - Línea.
   - Sublínea.
   - Clasificación de precios.
   - Segmentación.
9. Mostrar tabla editable con:
   - Clave.
   - Nombre de Artículo.
   - Mínimo.
   - 2.º Mínimo.
   - Contar.
   - n.
   - Tipo de precio.
   - Sucursal.
   - Competencia.
   - Ticket.
   - TOPE 1.
   - TOPE 2.
   - TOPE 3.
   - $ Final Segmento 1.
   - % Margen Segmento 1.
   - $ Final Segmento 2.
   - % Margen Segmento 2.
   - $ Final Segmento 3.
   - % Margen Segmento 3.
10. Permitir editar valores de precio final y recalcular márgenes.
11. Validar topes.
12. Guardar resultados.
13. Consultar una tabla inferior de **Historial de Ajustes**.
14. Abrir el detalle de un ajuste histórico en una ventana modal.
15. Exportar resultado a Excel.
16. Mantener claves de artículo como texto.
17. Conservar trazabilidad de origen:
   - Si el dato viene de BASE A.
   - Si viene de consulta.
   - Si viene de fórmula replicada.
   - Si fue editado manualmente por usuario.

---

## 7. Archivos fuente

### 7.1 BASE A

Archivo de entrada del usuario.

Columnas detectadas:

```text
ID
ID Archivo
Usuario
Clave Artículo
Descripción
Precio Caja
Precio Media Caja
Precio Intermedio
Precio Pieza
Sucursales
Competencia
Motivo
Comentario
Fecha inicio
Fecha fin
Tipo de Variación
Tipo de ejecución
Tipo precio
```

Reglas:

- La clave de artículo debe manejarse siempre como texto.
- Las columnas de precio deben ser numéricas.
- Las fechas deben manejarse como texto o fecha, pero exportarse en formato `AAAA-MM-DD`.
- El usuario debe ser obligatorio.
- Los precios pueden venir vacíos si el ajuste se calcula desde reglas.
- Sucursales puede venir como lista separada por coma.
- Competencia puede venir vacía si será determinada por consulta.

---

### 7.2 BASE B

Archivo modelo para construir salida y lógica de negocio.

Hoja principal:

```text
Chequeo de precios
```

Esta hoja contiene columnas base, columnas de sucursal/competencia y columnas calculadas.

Las columnas calculadas más relevantes que deben replicarse son:

```text
Minimo
2! Minimo
Diferencia
Promedio
Diferencia
Mediana
Diferencia
Clasificacion
Factor
Margen Minimo
Precio m Min
Margen Objetivo
Precio m Objetivo
Margen Maximo
Precio m Maximo
Margen PZ
Margen Vs CC
Importe Min
Fecha de Vigencia
AUMI
$ min p politica
Filtro 1 AUMI
Segmento 1
Segmento 2
Segmento 3
Ticket min
Margen Vs CC
$ Segmento 1
$ Segmento 2
$ Segmento 3
$ Final Segmento 1
% Margen
$ Final Segmento 2
% Margen
$ Final Segmento 3
% Margen
Dif Seg 2 vs 1
Dif Seg 3 vs 1
Error en precio
Dif $ anterior S1
Dif % anterior S1
Dif $ anterior S2
Dif % anterior S2
Dif $ anterior S3
Dif % anterior S3
contar
n
Competencia
TOPE 1
TOPE 2
TOPE 3
$ Final Segmento 1
% Margen
$ Final Segmento 2
% Margen
$ Final Segmento 3
% Margen
```

---

## 8. Fórmulas críticas que deben replicarse

El aplicativo debe replicar estas fórmulas usando lógica backend o motor Excel, manteniendo equivalencia contra BASE B.

```excel
Minimo = SMALL($R5:$HK5,3)

2! Minimo = SMALL($R5:$HK5,4)

Diferencia = KE5/KD5-1

Promedio = AVERAGE($R5:KC5)

Diferencia promedio = KG5/KD5-1

Mediana = MEDIAN($R5:KC5)

Diferencia mediana = KI5/KD5-1

Precio m Maximo = $J5/(1-KQ5)

$ min p politica = IF((KF5>0.05),KE5,KD5)

Filtro 1 AUMI =
IF(
  KU5=0,
  KX5/(1-KZ5),
  IF(
    KU5>(KX5/(1-KZ5)),
    KU5,
    KX5/(1-KZ5)
  )
)

Margen Vs CC =
IF($E5="EXH",(KY5-$M5)/KY5,(KY5-$J5)/KY5)

$ Segmento 1 = KY5

$ Segmento 2 =
IF(
  KU5=0,
  LE5/(1-LA5),
  IF(
    ((KX5/(1-KZ5))/(1-LA5))>KU5,
    (KX5/(1-KZ5))/(1-LA5),
    KU5
  )
)

$ Segmento 3 =
IF(
  KU5=0,
  LE5/(1-LB5),
  IF(
    ((KX5/(1-KZ5))/(1-LB5))>KU5,
    (KX5/(1-KZ5))/(1-LB5),
    KU5
  )
)

$ Final Segmento 1 =
IF($E5="EXH",(LE5*(1-KS5))*KL5,LE5)

% Margen S1 =
(LH5-$J5)/LH5

$ Final Segmento 2 =
IF($E5="EXH",(LF5*(1-KS5))*KL5,LF5)

% Margen S2 =
(LJ5-$J5)/LJ5

$ Final Segmento 3 =
IF($E5="EXH",(LG5*(1-KS5))*KL5,LG5)

% Margen S3 =
(LL5-$J5)/LL5

Dif Seg 2 vs 1 =
LJ5/LH5-1

Dif Seg 3 vs 1 =
LL5/LH5-1

Error en precio =
IF(LO5<LN5,"Error","OK")

Dif $ anterior S1 =
LH5-$L5

Dif % anterior S1 =
LQ5/LH5

Dif $ anterior S2 =
LJ5-$N5

Dif % anterior S2 =
LS5/LJ5

Dif $ anterior S3 =
LL5-$P5

Dif % anterior S3 =
LU5/LL5

contar =
COUNT($R5:$KC5)

TOPE 1 =
IF(LH5>$KR5,"Topar","Ok")

TOPE 2 =
IF(LJ5>$KR5,"Topar","Ok")

TOPE 3 =
IF(LL5>$KR5,"Topar","Ok")

$ Final Segmento 1 redondeado =
ROUNDUP(LH5,1)

% Margen final S1 =
(MC5-$J5)/MC5

$ Final Segmento 2 redondeado =
ROUNDUP(LJ5,1)

% Margen final S2 =
(ME5-$J5)/ME5

$ Final Segmento 3 redondeado =
ROUNDUP(LL5,1)

% Margen final S3 =
(MG5-$J5)/MG5
```

---

## 9. Reglas de negocio

### 9.1 Generación de BASE B

El sistema debe partir de BASE A y construir BASE B.

Para cada registro de BASE A:

1. Identificar clave de artículo.
2. Buscar información maestra del artículo:
   - Nombre de artículo.
   - Tipo de chequeo.
   - Línea.
   - Sublínea.
   - Agrupación.
   - Proveedor.
   - Costos.
   - Segmentos.
   - Márgenes.
3. Buscar información de precios por sucursal y competencia.
4. Llenar columnas no calculadas mediante consultas.
5. Calcular columnas derivadas con las fórmulas replicadas de BASE B.
6. Mostrar resultado en interfaz.
7. Permitir ajuste manual controlado.
8. Guardar resultado final.

---

### 9.2 Columnas calculadas

Las columnas calculadas no deben ser capturadas manualmente como fuente principal.

Deben generarse con:

- Fórmula equivalente de BASE B.
- Misma lógica de redondeo.
- Misma lógica de margen.
- Misma lógica de topes.
- Mismo comportamiento ante valores vacíos.

---

### 9.3 Columnas por consulta

Las columnas que no sean calculadas deben venir de consultas.

Ejemplos:

```text
Nombre de Artículo
Tipo de Chequeo
Nombre de Línea
Nombre de Sublínea
Agrupación
Nombre de Proveedor
Costo Promedio
Costo Promedio Pza
CC
CC pz
Segmentos
Sucursal
Competencia
Último Precio
Ticket
Clasificación
Factor
Márgenes de política
Fecha de vigencia
AUMI
```

Para el MVP se permite simular consultas con tablas locales SQLite o archivos CSV/XLSX, pero la arquitectura debe dejar preparado el cambio a SQL Server/API.

---

### 9.4 Topes

El sistema debe calcular:

```text
TOPE 1
TOPE 2
TOPE 3
```

Regla:

```text
Si precio final del segmento > Precio máximo permitido, mostrar "Topar".
Si no, mostrar "Ok".
```

---

### 9.5 Margen negativo

Si el margen calculado es menor a 0, la celda debe mostrarse visualmente en rojo.

---

### 9.6 Precio final

Los precios finales deben redondearse a 1 decimal hacia arriba.

Ejemplo:

```text
ROUNDUP(precio, 1)
```

---

### 9.7 Edición manual

El usuario puede editar:

```text
n
$ Final Segmento 1
$ Final Segmento 2
$ Final Segmento 3
```

Cuando edite un precio final, el sistema debe recalcular margen y topes.

Cuando edite `n`, el sistema debe recalcular los datos dependientes, según las reglas definidas.

---

## 10. Pantalla principal

La pantalla debe parecerse al Stitch/HTML adjunto.

### Componentes

1. Barra superior de filtros:
   - Línea.
   - Sublínea.
   - Clasificación de Precios.
   - Segmentación.

2. Tabla de resultados:
   - Scroll horizontal.
   - Encabezados fijos.
   - Columnas principales visibles.
   - Columnas de precios finales resaltadas.
   - Márgenes negativos en rojo.
   - Celdas editables donde aplique.

3. Botones:
   - Aceptar.
   - Cancelar.
   - Exportar Excel.
   - Cargar BASE A.
   - Ver errores.
   - Descargar BASE B.

4. Tabla inferior de historial:
   - Debe mostrarse debajo de la tabla principal de ajustes.
   - Título: **Historial de Ajustes**.
   - Columnas:
     - Fecha.
     - Claves Ajustadas.
     - Segmentos.
     - Detalle.
   - La columna **Detalle** debe tener un botón azul llamado **Detalle**.
   - Al dar clic en **Detalle**, debe abrirse una ventana modal con la tabla de ajustes incluidos en ese evento histórico.
   - La tabla de detalle debe reutilizar la misma estructura visual de la tabla principal.
   - El botón **Cancelar** dentro del modal debe cerrar la ventana sin modificar información.
   - El modal también debe poder cerrarse con un botón de cierre en la parte superior.

---

## 11. Flujo funcional

### Paso 1 — Carga

El usuario carga archivo BASE A.

El sistema valida:

```text
Archivo válido.
Hoja esperada.
Columnas requeridas.
Claves como texto.
Precios numéricos.
Fechas válidas.
Usuario informado.
```

---

### Paso 2 — Validación

El sistema genera un resumen:

```text
Total de registros cargados.
Registros válidos.
Registros con error.
Registros con advertencia.
Claves no encontradas.
Sucursales no encontradas.
Competencias no encontradas.
Precios vacíos.
```

---

### Paso 3 — Construcción de BASE B

El sistema consulta catálogos y precios, genera columnas no calculadas y replica fórmulas de BASE B.

---

### Paso 4 — Revisión visual

El usuario revisa en pantalla:

```text
Mínimo
2.º mínimo
Competencia
Sucursal
Ticket
Topes
Precio final por segmento
Margen por segmento
Errores de precio
Diferencias vs precio anterior
```

---

### Paso 5 — Edición

El usuario puede ajustar manualmente campos permitidos.

El sistema recalcula automáticamente.

---

### Paso 6 — Guardado

El usuario guarda la propuesta.

El sistema registra:

```text
Usuario
Fecha y hora
Archivo origen
Registros procesados
Valores originales
Valores calculados
Valores editados
Estatus
```

---

### Paso 7 — Historial de ajustes

Después de guardar un ajuste, el sistema debe registrar un evento en la tabla inferior **Historial de Ajustes**.

Cada evento debe mostrar:

```text
Fecha
Claves Ajustadas
Segmentos
Detalle
```

Cuando el usuario presione el botón **Detalle**, el sistema debe abrir un modal con los registros incluidos en ese ajuste histórico.

El detalle debe mostrar la misma estructura de la tabla principal, pero en modo consulta.

---

### Paso 8 — Exportación

El usuario puede exportar la BASE B generada en Excel.

La exportación debe conservar:

```text
Encabezados
Formato moneda
Formato porcentaje
Colores
Columnas calculadas
Fórmulas, si se decide exportarlas como fórmula Excel
```

---

## 12. Requerimientos técnicos

### Stack sugerido

```text
Frontend: React + Vite + Tailwind
Backend: Python FastAPI
Motor Excel: openpyxl + pandas
Base de datos local MVP: SQLite
Exportación Excel: openpyxl
Autenticación MVP: usuario capturado o login básico
```

---

## 13. Arquitectura MVP

```text
Usuario
  ↓
Frontend React
  ↓
API FastAPI
  ↓
Servicio de carga Excel
  ↓
Servicio de validación
  ↓
Servicio de consultas / catálogos
  ↓
Motor de cálculo BASE B
  ↓
Base de datos SQLite
  ↓
Exportador Excel
```

---

## 14. Modelo de datos sugerido

### tabla archivos_cargados

```sql
CREATE TABLE archivos_cargados (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre_archivo TEXT,
    usuario TEXT,
    fecha_carga TEXT,
    total_registros INTEGER,
    registros_validos INTEGER,
    registros_error INTEGER,
    estatus TEXT
);
```

### tabla solicitudes_base_a

```sql
CREATE TABLE solicitudes_base_a (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_archivo INTEGER,
    usuario TEXT NOT NULL,
    clave_articulo TEXT,
    descripcion TEXT,
    precio_caja REAL,
    precio_media_caja REAL,
    precio_intermedio REAL,
    precio_pieza REAL,
    sucursales TEXT,
    competencia TEXT,
    motivo TEXT,
    comentario TEXT,
    fecha_inicio TEXT,
    fecha_fin TEXT,
    tipo_variacion TEXT,
    tipo_ejecucion TEXT,
    tipo_precio TEXT
);
```

### tabla resultado_base_b

```sql
CREATE TABLE resultado_base_b (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_archivo INTEGER,
    clave_articulo TEXT,
    nombre_articulo TEXT,
    tipo_chequeo TEXT,
    linea TEXT,
    sublinea TEXT,
    agrupacion TEXT,
    proveedor TEXT,
    sucursal TEXT,
    competencia TEXT,
    ticket TEXT,
    minimo REAL,
    segundo_minimo REAL,
    contar INTEGER,
    n INTEGER,
    tipo_precio TEXT,
    tope_1 TEXT,
    tope_2 TEXT,
    tope_3 TEXT,
    precio_final_s1 REAL,
    margen_s1 REAL,
    precio_final_s2 REAL,
    margen_s2 REAL,
    precio_final_s3 REAL,
    margen_s3 REAL,
    error_precio TEXT,
    editado_manual INTEGER DEFAULT 0,
    fecha_calculo TEXT
);
```

### tabla historial_ajustes

```sql
CREATE TABLE historial_ajustes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_archivo INTEGER,
    fecha TEXT,
    usuario TEXT,
    claves_ajustadas INTEGER,
    segmentos TEXT,
    estatus TEXT
);
```

### tabla historial_ajustes_detalle

```sql
CREATE TABLE historial_ajustes_detalle (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    id_historial INTEGER,
    clave_articulo TEXT,
    nombre_articulo TEXT,
    minimo REAL,
    segundo_minimo REAL,
    contar INTEGER,
    n INTEGER,
    tipo_precio TEXT,
    sucursal TEXT,
    competencia TEXT,
    ticket TEXT,
    tope_1 TEXT,
    tope_2 TEXT,
    tope_3 TEXT,
    precio_final_s1 REAL,
    margen_s1 REAL,
    precio_final_s2 REAL,
    margen_s2 REAL,
    precio_final_s3 REAL,
    margen_s3 REAL
);
```

---

## 15. Historias de usuario

| ID | Historia de usuario | Criterio de aceptación |
|---|---|---|
| HU-01 | Como usuario de precios quiero cargar una BASE A para iniciar el proceso de ajuste de precios. | Dado que soy un usuario de precios, para cuando cargue un archivo válido, luego el sistema debe leerlo y mostrar el total de registros detectados. |
| HU-02 | Como usuario de precios quiero validar la estructura de BASE A para evitar errores antes de calcular precios. | Dado que soy un usuario de precios, para cuando falte una columna obligatoria, luego el sistema debe mostrar el error y bloquear el cálculo. |
| HU-03 | Como usuario de precios quiero generar una BASE B a partir de BASE A para revisar los precios propuestos. | Dado que soy un usuario de precios, para cuando ejecute el cálculo, luego el sistema debe construir la tabla con datos consultados y columnas calculadas. |
| HU-04 | Como usuario de precios quiero que las fórmulas de BASE B se repliquen para que el resultado sea consistente con Excel. | Dado que soy un usuario de precios, para cuando se calcule un registro, luego el resultado debe coincidir con la lógica de BASE B. |
| HU-05 | Como usuario de precios quiero filtrar por línea, sublínea, clasificación y segmentación para revisar más rápido. | Dado que soy un usuario de precios, para cuando seleccione un filtro, luego la tabla debe mostrar únicamente los registros correspondientes. |
| HU-06 | Como usuario de precios quiero editar precios finales para ajustar casos específicos. | Dado que soy un usuario de precios, para cuando modifique un precio final, luego el sistema debe recalcular margen y topes. |
| HU-07 | Como usuario de precios quiero visualizar topes para identificar precios fuera de política. | Dado que soy un usuario de precios, para cuando un precio final supere el máximo permitido, luego el sistema debe mostrar “Topar”. |
| HU-08 | Como usuario de precios quiero guardar los resultados para conservar trazabilidad. | Dado que soy un usuario de precios, para cuando presione Guardar, luego el sistema debe registrar archivo, usuario, fecha, valores calculados y valores editados. |
| HU-09 | Como usuario de precios quiero exportar la BASE B para compartirla o cargarla en otros procesos. | Dado que soy un usuario de precios, para cuando descargue el resultado, luego el sistema debe generar un Excel con formato, columnas y cálculos esperados. |
| HU-10 | Como usuario de precios quiero consultar el historial de ajustes para revisar qué cambios se realizaron anteriormente. | Dado que soy un usuario de precios, para cuando se guarde un ajuste, luego el sistema debe agregar un registro en la tabla Historial de Ajustes con fecha, claves ajustadas, segmentos y botón de detalle. |
| HU-11 | Como usuario de precios quiero abrir el detalle de un ajuste histórico para consultar las claves y precios modificados. | Dado que soy un usuario de precios, para cuando presione el botón Detalle, luego el sistema debe abrir un modal con la tabla de registros del ajuste seleccionado en modo consulta. |

---

# Prompt maestro para Antigravity/Codex

```text
Actúa como un arquitecto fullstack senior, experto en React, FastAPI, Python, pandas, openpyxl, SQLite, automatización de Excel y aplicaciones empresariales de pricing retail.

Necesito que construyas un aplicativo web MVP para ajuste de precios regionales. El sistema debe partir de una BASE A de entrada y generar una BASE B calculada, usando como referencia los archivos adjuntos del proyecto.

Archivos de referencia:
1. BASE A.xlsm
2. Ajuste Básicos e Importantes Abarrotes 09-04-2026 (1).xlsx
3. code.html
4. PDFs de mapeo AI + Ajustes precios

Objetivo:
Crear una aplicación web donde el usuario cargue una BASE A y el sistema genere una tabla tipo BASE B para revisión, edición, validación y exportación de ajustes de precios.

Stack requerido:
- Frontend: React + Vite + TailwindCSS.
- Backend: Python FastAPI.
- Motor de procesamiento: pandas + openpyxl.
- Base de datos local MVP: SQLite.
- Exportación Excel: openpyxl.
- Mantener el proyecto simple, ejecutable localmente y bien organizado.

Estructura esperada del proyecto:
pricing-app/
  backend/
    main.py
    requirements.txt
    database.py
    models.py
    services/
      excel_reader.py
      validator.py
      base_b_builder.py
      calculation_engine.py
      export_service.py
      catalog_service.py
    storage/
      uploads/
      exports/
      app.db
  frontend/
    package.json
    index.html
    src/
      main.jsx
      App.jsx
      components/
        UploadPanel.jsx
        FilterBar.jsx
        PricingTable.jsx
        ValidationSummary.jsx
        ActionButtons.jsx
        HistoryTable.jsx
        HistoryDetailModal.jsx
      services/
        api.js
      styles/
        index.css
  README.md

BASE A:
El archivo BASE A contiene la hoja "Carga Precios" y tiene encabezados en la fila 4.

Columnas esperadas:
- ID
- ID Archivo
- Usuario
- Clave Artículo
- Descripción
- Precio Caja
- Precio Media Caja
- Precio Intermedio
- Precio Pieza
- Sucursales
- Competencia
- Motivo
- Comentario
- Fecha inicio
- Fecha fin
- Tipo de Variación
- Tipo de ejecución
- Tipo precio

Reglas de lectura de BASE A:
- Leer a partir de la fila 5.
- La Clave Artículo debe manejarse siempre como texto.
- No convertir claves a número.
- Conservar ceros a la izquierda.
- Validar que Usuario exista.
- Validar precios como numéricos cuando vengan informados.
- Validar fechas en formato AAAA-MM-DD si vienen informadas.
- Sucursales puede venir como texto separado por coma.
- Competencia puede venir vacía.
- Generar errores claros por fila.

BASE B:
El archivo Ajuste Básicos e Importantes Abarrotes 09-04-2026 (1).xlsx contiene la hoja "Chequeo de precios".
Debe usarse como fuente de referencia para:
- Estructura de columnas.
- Fórmulas.
- Formatos.
- Nombres de columnas.
- Comportamiento de cálculo.

La fila 4 contiene los encabezados.
Las filas 1, 2 y 3 contienen agrupadores de sucursal, clave de sucursal y competencia en las columnas de precios de competencia.
Las columnas R a KC contienen pares de "Último Precio" y "Ticket" por competencia/sucursal.
Las columnas KD en adelante contienen cálculos y resultados.

Columnas calculadas principales de BASE B que debes replicar:
- Minimo
- 2! Minimo
- Diferencia
- Promedio
- Mediana
- Clasificacion
- Factor
- Margen Minimo
- Precio m Min
- Margen Objetivo
- Precio m Objetivo
- Margen Maximo
- Precio m Maximo
- Margen PZ
- Margen Vs CC
- Importe Min
- Fecha de Vigencia
- AUMI
- $ min p politica
- Filtro 1 AUMI
- Segmento 1
- Segmento 2
- Segmento 3
- Ticket min
- $ Segmento 1
- $ Segmento 2
- $ Segmento 3
- $ Final Segmento 1
- % Margen
- $ Final Segmento 2
- % Margen
- $ Final Segmento 3
- % Margen
- Dif Seg 2 vs 1
- Dif Seg 3 vs 1
- Error en precio
- Dif $ anterior S1
- Dif % anterior S1
- Dif $ anterior S2
- Dif % anterior S2
- Dif $ anterior S3
- Dif % anterior S3
- contar
- n
- Competencia
- TOPE 1
- TOPE 2
- TOPE 3
- $ Final Segmento 1 redondeado
- % Margen final S1
- $ Final Segmento 2 redondeado
- % Margen final S2
- $ Final Segmento 3 redondeado
- % Margen final S3

Debes implementar un motor de cálculo en Python que replique la lógica de Excel.

Importante:
- Implementa funciones auxiliares en Python equivalentes a SMALL, AVERAGE, MEDIAN, ROUNDUP, IF y validaciones de división segura.
- Si hay valores vacíos, ignorarlos en SMALL, AVERAGE, MEDIAN y COUNT igual que Excel.
- Si no hay suficientes valores para SMALL número 3 o 4, devolver null y registrar advertencia.
- Si hay división entre cero, devolver null y registrar advertencia.
- El motor de cálculo debe tener pruebas unitarias simples.

Columnas no calculadas:
Todas las columnas no calculadas deben obtenerse por consulta.
Para el MVP, si no existe una base de datos real, genera catálogos simulados a partir de la BASE B de ejemplo.
Usa la BASE B como fuente semilla para catálogos:
- Catálogo de artículos.
- Catálogo de costos.
- Catálogo de segmentos.
- Catálogo de márgenes.
- Catálogo de sucursales.
- Catálogo de competencias.
- Catálogo de precios de competencia.
Pero deja el código preparado para reemplazar estos catálogos por consultas SQL o APIs.

Interfaz:
Usa como referencia visual el archivo code.html y la imagen adjunta.
La pantalla debe tener:
1. Barra de filtros:
   - Línea
   - Sublínea
   - Clasificación de Precios
   - Segmentación

2. Tabla amplia con scroll horizontal:
   - Clave
   - Nombre de Artículo
   - Minimo
   - 2! Minimo
   - contar
   - n
   - Tipo de precio
   - Sucursal
   - Competencia
   - Ticket
   - TOPE 1
   - TOPE 2
   - TOPE 3
   - $ Final Segmento 1
   - % Margen S1
   - $ Final Segmento 2
   - % Margen S2
   - $ Final Segmento 3
   - % Margen S3

3. Las columnas de precio final deben resaltarse en verde.
4. Los márgenes negativos deben mostrarse en rojo.
5. La columna n debe ser editable.
6. Los precios finales deben ser editables.
7. Cuando el usuario edite un precio final, recalcula margen y topes en frontend y también confirma en backend al guardar.
8. Agrega botones:
   - Cargar BASE A
   - Procesar
   - Aceptar
   - Cancelar
   - Guardar
   - Exportar Excel
   - Ver errores

9. Debajo de la tabla principal agrega una tabla llamada "Historial de Ajustes".
   La tabla debe tener las columnas:
   - Fecha
   - Claves Ajustadas
   - Segmentos
   - Detalle

10. En la columna Detalle debe existir un botón azul llamado "Detalle".
    Al hacer clic debe abrir un modal llamado "Detalle de Ajustes".
    El modal debe mostrar una tabla con la misma estructura de columnas que la tabla principal.
    El modal debe ser solo de consulta.
    Debe tener botón "Cancelar" para cerrar.
    También debe tener botón de cerrar en la parte superior.

Backend:
Crear endpoints:
POST /upload-base-a
- Recibe archivo Excel.
- Guarda archivo.
- Valida estructura.
- Regresa resumen de validación.

POST /process/{file_id}
- Genera BASE B.
- Ejecuta consultas/catálogos.
- Ejecuta motor de cálculo.
- Guarda resultados en SQLite.

GET /results/{file_id}
- Regresa resultados para tabla frontend.

PATCH /results/{row_id}
- Actualiza campos editables.
- Recalcula margen y topes.

POST /save/{file_id}
- Marca resultados como guardados.

GET /export/{file_id}
- Genera y descarga Excel de salida.

GET /filters/{file_id}
- Regresa valores disponibles de Línea, Sublínea, Clasificación de Precios y Segmentación.

GET /errors/{file_id}
- Regresa errores y advertencias detectadas.

GET /history/{file_id}
- Regresa el historial de ajustes del archivo o proceso.
- Debe regresar fecha, claves ajustadas, segmentos y id del historial.

GET /history/{history_id}/detail
- Regresa el detalle del ajuste histórico seleccionado.
- Debe regresar los registros con la misma estructura de la tabla principal.

Base de datos SQLite:
Crea las tablas:
archivos_cargados
solicitudes_base_a
resultado_base_b
catalogo_articulos
catalogo_precios_competencia
catalogo_margenes
log_validaciones
log_ediciones
historial_ajustes
historial_ajustes_detalle

Reglas de guardado:
- Guardar usuario.
- Guardar archivo origen.
- Guardar fecha/hora.
- Guardar resultado calculado.
- Guardar si fue editado manualmente.
- Guardar valor anterior y nuevo cuando se edite.
- Al guardar o aceptar un ajuste, crear un registro en historial_ajustes.
- Guardar en historial_ajustes_detalle las claves, segmentos, precios finales, márgenes, topes, competencia, sucursal y ticket incluidos en ese evento.
- La tabla Historial de Ajustes debe actualizarse después de guardar.

Exportación Excel:
- Exportar un archivo .xlsx con la estructura de BASE B.
- Mantener formato de moneda.
- Mantener formato de porcentaje.
- Mantener encabezados.
- Resaltar precios finales en verde.
- Márgenes negativos en rojo.
- Claves como texto.
- Incluir hoja "Errores" con advertencias y errores.
- Incluir hoja "Resumen" con totales.

Validaciones:
- Archivo vacío.
- Hoja no encontrada.
- Columnas faltantes.
- Usuario vacío.
- Clave vacía.
- Clave no encontrada en catálogo.
- Sucursal no encontrada.
- Competencia no encontrada.
- Precio inválido.
- Fecha inválida.
- No hay suficientes precios para calcular mínimo 3 o mínimo 4.
- Precio final supera tope.
- Margen negativo.
- Error en precio cuando Dif Seg 3 vs 1 es menor que Dif Seg 2 vs 1.

Criterios de aceptación:
1. Puedo cargar BASE A.
2. El sistema valida estructura y muestra errores claros.
3. El sistema genera una tabla visual similar a code.html.
4. El sistema calcula mínimo, segundo mínimo, promedio, mediana, márgenes, topes y precios finales.
5. El sistema permite editar n y precios finales.
6. Al editar precios, recalcula márgenes.
7. Al guardar, se persisten los datos.
8. Al guardar, se agrega un registro en la tabla Historial de Ajustes.
9. Al presionar Detalle en el historial, se abre un modal con los registros del ajuste histórico.
10. Al exportar, se genera Excel descargable.
11. Las claves se conservan como texto.
12. El resultado debe ser consistente con las fórmulas de BASE B.

Entrega:
Primero crea todo el proyecto funcional.
Después dame instrucciones claras para ejecutarlo en Windows con PowerShell:
- Crear entorno virtual backend.
- Instalar requirements.
- Ejecutar FastAPI.
- Instalar dependencias frontend.
- Ejecutar React.
- URL local para abrir el aplicativo.

No uses datos hardcodeados en frontend salvo ejemplos visuales.
La lógica debe vivir en backend.
El frontend debe consumir APIs.
Incluye README.md completo.
Incluye comentarios en el código en español.
```

---

# Prompt corto para iterar después de que Codex genere el proyecto

```text
Revisa el proyecto que generaste contra los archivos reales adjuntos.

Necesito que valides específicamente:

1. Que BASE A.xlsm se lea desde la hoja "Carga Precios" con encabezados en fila 4.
2. Que la clave de artículo se conserve como texto.
3. Que la BASE B se construya usando como referencia "Ajuste Básicos e Importantes Abarrotes 09-04-2026 (1).xlsx", hoja "Chequeo de precios".
4. Que las fórmulas calculadas desde KD en adelante se repliquen en Python o se exporten como fórmulas Excel equivalentes.
5. Que las columnas de precio final se redondeen con ROUNDUP a 1 decimal.
6. Que TOPE 1, TOPE 2 y TOPE 3 funcionen igual que en Excel.
7. Que el frontend se parezca al archivo code.html adjunto.
8. Que los filtros Línea, Sublínea, Clasificación de Precios y Segmentación funcionen.
9. Que los precios finales sean editables.
10. Que al editar precios se recalculen márgenes y topes.
11. Que el Excel exportado mantenga formato de moneda, porcentaje, colores y claves como texto.
12. Que debajo de la tabla principal exista la tabla "Historial de Ajustes" con columnas Fecha, Claves Ajustadas, Segmentos y Detalle.
13. Que el botón Detalle abra un modal con la tabla de ajustes históricos en modo consulta.
14. Que el botón Cancelar cierre el modal o cancele la acción según corresponda.

Corrige cualquier diferencia y explícame qué archivos modificaste.
```

---

# Recomendación de desarrollo por fases

## Fase 1

Construir:

- Carga de BASE A.
- Validación de estructura.
- Generación básica de tabla visual.
- Exportación Excel.
- Interfaz parecida al Stitch/HTML.

## Fase 2

Completar:

- Réplica total de fórmulas.
- Trazabilidad.
- Logs de edición.
- Validaciones avanzadas.
- Conexión futura a SQL/API.
- Comparación contra BASE B real.
