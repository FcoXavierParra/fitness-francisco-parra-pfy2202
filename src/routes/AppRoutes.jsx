import React, { lazy } from "react";
import { Routes, Route } from "react-router";
import Layout from "../layouts/Layout";

// Rutas del sitio. Cada página se descarga recién cuando se visita (React.lazy)
const Inicio = lazy(() => import("../pages/Inicio"));
const Entrenamiento = lazy(() => import("../pages/Entrenamiento"));
const NoEncontrado = lazy(() => import("../pages/NoEncontrado"));

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        {/* El parámetro define qué entrenamiento se pide por REST (ficha) y por GraphQL (ejercicios y calorías) */}
        <Route path="entrenamientos/:id" element={<Entrenamiento />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
