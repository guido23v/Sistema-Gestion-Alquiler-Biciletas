# Sistema de Gestión de Alquiler de Bicicletas

## Estructura
- `backend/` → API REST en Node.js + Express + Sequelize (SQLite)
- `frontend/` → Angular 18 (standalone components)

## Cómo correrlo

### 1. Backend
```
cd backend
npm install
npm start
```
Corre en http://localhost:3000. La base de datos SQLite (`database.sqlite`) se crea sola al iniciar.

### 2. Frontend
```
cd frontend
npm install
npm start
```
Corre en http://localhost:4200 y usa un proxy (`proxy.conf.json`) hacia el backend en el puerto 3000, así que no hay problemas de CORS en desarrollo.

## Endpoints principales
- GET/POST/PUT/DELETE /api/bicicletas
- GET/POST/PUT/DELETE /api/clientes
- GET/POST/PUT/DELETE /api/estaciones
- GET/POST/PUT/DELETE /api/alquileres
- PATCH /api/alquileres/:id/finalizar → cierra el alquiler y libera la bicicleta

## Reglas de negocio implementadas
- Al crear un alquiler, se valida que la bicicleta esté en estado "disponible"; si no, se rechaza.
- Al crear el alquiler, la bicicleta pasa a "alquilada" automáticamente.
- Al finalizar un alquiler (fecha_fin), la bicicleta vuelve a "disponible".

## Notas
- La BD es SQLite por simplicidad (no requiere instalar motor aparte). Para usar MySQL/PostgreSQL solo se cambia `backend/config/database.js`.
