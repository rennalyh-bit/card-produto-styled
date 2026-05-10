import CardProduto from "./components/CardProduto";

function App() {
  return (
    <>
      <CardProduto
        nome="Headphone Quantum"
        preco="R$ 799"
        adicionado={true}
      />
    </>
  );
}

export default App;