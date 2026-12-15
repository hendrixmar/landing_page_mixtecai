# Artesanos Digitales

Landing de desarrollo de software a medida en San Pedro Cholula, Puebla, construida con Next.js, React y TypeScript. Presenta cuatro demos con capturas: MAFEVA, TierraPay, POS y DeepRead.

## Desarrollo local

Instala las dependencias con `npm ci`. Copia `.env.example` a `.env.local` y configura `OPENROUTER_API_KEY` para usar el descubrimiento local. `DATABASE_PATH` indica dónde se guarda su base SQLite.

Ejecuta `npm run dev` para desarrollar. `npm run build` genera la aplicación y `npm start` la sirve. La compilación local predeterminada conserva el descubrimiento; `docker-compose.yml` permite ejecutar esa aplicación con un volumen para sus datos.

## Producción

Consulta [deployment.md](deployment.md) para el alcance de la versión pública estática, el proceso de entrega y las restricciones de DNS.
