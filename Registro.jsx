export default function App() {
  const productos = [
    { id: 1, nombre: "Cuaderno", precio: 5.5 },
    { id: 2, nombre: "Borrador", precio: 1.0 },
    { id: 3, nombre: "Tajalápiz", precio: 2.0 },
  ];

  return (
    <div>
      <h1>Lista de productos</h1>
      <ul>
        {productos.map((p) => (
          <li key={p.id}>
            {p.nombre} - ${p.precio.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}
