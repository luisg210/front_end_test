import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense } from "react";
import { Loading } from "@/shared";
import MainLayout from "@/layouts/MainLayout";
import { ProductsView } from "@/modules/products";

export const AppRouter = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {/* Publics routes */}
        <Route
          path="/"
          element={
            <MainLayout>
              <ProductsView />
            </MainLayout>
          }
        />
        {/* Default route */}
        <Route path="/*" element={<Navigate to="/" />} />
      </Routes>
    </Suspense>
  );
};
