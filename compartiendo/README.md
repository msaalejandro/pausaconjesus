# Compartiendo el pan

Servicio de una actividad de Pausa con Jesús. La vista pública muestra estimaciones
de impacto y el avance de los aportes confirmados. El panel registra aportes
recibidos por fuera del servicio, confirma cada uno y guarda gastos con tickets
privados. La calculadora pública no procesa pagos.

## Impacto configurable

El panel permite cambiar el nombre de la actividad, el tipo de ayuda, su costo
por persona, el mínimo y de una a seis metas ascendentes en MXN. Los importes se
almacenan en centavos. Personas con ayuda completa estimada es la parte entera
de dividir monto entre costo por persona. El impacto de un aporte parcial se
muestra como porcentaje. Los fondos confirmados se suman antes de estimar
personas, así que los aportes pequeños se acumulan.

Configuración inicial: desayuno completo, $75 por persona y aportes desde $50.
Los escalones de $3,000, $4,500 y $6,000 representan 40, 60 y 80 personas.
El servicio en línea empieza con $0 y no contiene los datos ficticios de la demo.

## Cloudflare

Este Worker es independiente de `pausaconjesus` y solo toma el dominio
`compartiendo.pausaconjesus.com`. El Durable Object con SQLite guarda los datos
compartidos. No se necesita crear una base manualmente. Ejecutar desde
`compartiendo/` con Node 22 o posterior:

```sh
npm ci
npm run verify
npx wrangler login
npm run deploy
npx wrangler secret put ORGANIZER_TOKEN
npx wrangler secret put MCP_TOKEN
```

Los dos secretos deben ser aleatorios, distintos y tener al menos 32 caracteres.
Introducirlos mediante el diálogo de Wrangler o en Workers → Settings →
Variables and Secrets como **Secret**. Guardarlos en un gestor de contraseñas.
El panel mantiene la clave en memoria hasta cerrarlo o recargar la página.
El token MCP tiene permisos de consultar y crear pendientes. Los tickets y la
configuración requieren la clave del organizador.

Para conectar Workers Builds desde GitHub, usar el Worker `compartiendo-el-pan`,
el directorio raíz `compartiendo` y el comando de despliegue `npm run deploy`.
El archivo de configuración del Worker principal está en la raíz del repositorio.

## MCP HTTP

URL de producción: `https://compartiendo.pausaconjesus.com/mcp`. Transporte
Streamable HTTP con un encabezado `Authorization: Bearer <MCP_TOKEN>`.
Configuración para un cliente compatible con encabezados, como Gemini CLI:

```json
{
  "mcpServers": {
    "compartiendo-el-pan": {
      "httpUrl": "https://compartiendo.pausaconjesus.com/mcp",
      "headers": { "Authorization": "Bearer ${COMPARTIENDO_MCP_TOKEN}" }
    }
  }
}
```

Usar una variable local de entorno para el token y mantener activas las
confirmaciones del cliente. Un cliente con OAuth obligatorio necesita una
integración adicional. Nunca incorporar la clave del organizador a un cliente MCP.

- `consultar_avance` devuelve metas y cifras públicas en centavos.
- `registrar_aporte` recibe `monto_mxn` en pesos, alias opcional y una
  `referencia` única; al reintentar usar la misma referencia. Se guarda como
  pendiente y el organizador lo confirma en el panel.

## Verificación local

Con `npm run dev` el servicio corre con un almacén local independiente. Para
habilitar el panel y MCP en desarrollo, crear un `.dev.vars` con secretos de
prueba. `npm run demo -- ruta.html` genera un HTML con datos ficticios que se
abre sin servidor y conserva sus datos en el navegador.
