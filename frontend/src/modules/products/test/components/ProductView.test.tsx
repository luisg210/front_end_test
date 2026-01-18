import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, expect, it, vi } from "vitest";

// Importa tu componente
import { ProductsView } from "../../components/ProductView";

// Mock de dependencias compartidas
vi.mock("@/shared", () => ({
  useAppSnackbar: vi.fn(() => ({
    SnackbarComponent: <div data-testid="snackbar" />,
    showSnackbar: vi.fn(),
  })),
  MainTitle: ({ title }: { title: string }) => <h1>{title}</h1>,
}));

// Mock del hook useProduct
vi.mock("../../hooks/useProduct", () => ({
  useProduct: vi.fn(() => ({
    products: [{ id: 1, name: "Producto Test" }],
    error: null,
    loading: false,
    getProducts: vi.fn(),
    requestDelete: vi.fn(),
    ConfirmDialog: <div data-testid="confirm-dialog" />,
    searchProducts: vi.fn(),
  })),
}));

// Mock de componentes hijos
vi.mock("../../components/ProductList", () => ({
  ProductList: ({ products }: any) => (
    <div data-testid="product-list">
      {products.map((p: any) => (
        <div key={p.id}>{p.name}</div>
      ))}
    </div>
  ),
}));

vi.mock("../../components/ProductForm", () => ({
  ProductForm: ({ open }: any) =>
    open ? <div data-testid="product-form">Formulario abierto</div> : null,
}));

vi.mock("../../components/ProductSearch", () => ({
  ProductSearch: ({ onSearch }: any) => (
    <button
      data-testid="search-button"
      onClick={() => onSearch("Producto buscado")}
    >
      Buscar
    </button>
  ),
}));

// Función auxiliar para envolver con Provider
function renderWithProvider(ui: React.ReactNode) {
  const store = configureStore({
    reducer: {
      // si tienes slice real, lo importas aquí
      product: (state = { products: [] }) => state,
    },
  });
  return render(<Provider store={store}>{ui}</Provider>);
}

describe("ProductsView", () => {
  it("renderiza el título y la lista de productos", () => {
    renderWithProvider(<ProductsView />);
    expect(screen.getByText("Mis Productos")).toBeInTheDocument();
    expect(screen.getByText("Producto Test")).toBeInTheDocument();
  });

  it("abre el formulario al hacer click en el botón de agregar", () => {
    renderWithProvider(<ProductsView />);
    const addButton = screen.getByTitle("Agregar nota");
    fireEvent.click(addButton);
    expect(screen.getByTestId("product-form")).toBeInTheDocument();
  });

  it("muestra el ConfirmDialog y SnackbarComponent", () => {
    renderWithProvider(<ProductsView />);
    expect(screen.getByTestId("confirm-dialog")).toBeInTheDocument();
    expect(screen.getByTestId("snackbar")).toBeInTheDocument();
  });
});
