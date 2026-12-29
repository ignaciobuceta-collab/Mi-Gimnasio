# Mi Gimnasio

App web instalable: rutinas de 15 días, pesos, repeticiones, descansos, medidas y almanaque. Funciona sin conexión. Los datos quedan en el teléfono y nunca se suben a este repositorio.

## Ponerla en marcha

1. Subí todos estos archivos a la raíz del repositorio (Add file, Upload files, Commit changes).
2. Entrá en Settings, Pages. En "Source" elegí "Deploy from a branch", después la rama `main` y la carpeta `/(root)`, y tocá Save.
3. A los pocos minutos la app queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.
4. Abrí esa dirección en Chrome desde el teléfono y elegí "Instalar app" o "Agregar a la pantalla principal" en el menú.

## Qué hace cada archivo

`index.html` es la app. `exportar.js` arma el PDF y la base de datos (incluye jsPDF y sql.js, ambos con licencia MIT). `sw.js` permite usarla sin conexión. `manifest.json` y los íconos permiten instalarla.

## Exportar

Desde Almanaque, Rutina o Ajustes: PDF con gráficos, o base de datos SQLite (`.db`) que se puede volver a cargar en la app o abrir con cualquier programa para SQLite. La vista `detalle` reúne fecha, ejercicio, kilos y repeticiones.

## Actualizarla

Reemplazá los archivos por los nuevos. La próxima vez que la abras con conexión toma la versión nueva y conserva tus datos.

## Fotos

Las de cardio, pesos libres, rack, poleas Fox y hack squat son propias. Las de la línea Technogym Selection vienen del catálogo de Renewfit (https://www.renewfit.com/es/selection,g11.php). Se pueden cambiar desde la app, en la ficha de cada máquina.
