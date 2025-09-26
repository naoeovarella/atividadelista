import { useState } from "react";

function App() {
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [valorUnitario, setValorUnitario] = useState("");
  const [lista, setLista] = useState([]);

  function adicionarItem() {
    if (!descricao || !quantidade || !valorUnitario) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoItem = {
      descricao,
      quantidade: Number(quantidade),
      valorUnitario: Number(valorUnitario),
      valorTotal: Number(quantidade) * Number(valorUnitario),
    };

    setLista([...lista, novoItem]);

    // limpa os inputs
    setDescricao("");
    setQuantidade("");
    setValorUnitario("");
  }

  // calcula o total geral
  const totalGeral = lista.reduce((acc, item) => acc + item.valorTotal, 0);

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
     <h1>💰💲Lista de Orçamento</h1>

      {/* Inputs */}
      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantidade"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
        />
        <input
          type="number"
          placeholder="Valor Unitário"
          value={valorUnitario}
          onChange={(e) => setValorUnitario(e.target.value)}
        />
        <button onClick={adicionarItem}>Adicionar</button>
      </div>

      {/* Lista de itens */}
      {lista.length > 0 && (
        <table border="1" cellPadding="8" style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>Descrição</th>
              <th>Quantidade</th>
              <th>Valor Unitário</th>
              <th>Valor Total</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((item, index) => (
              <tr key={index}>
                <td>{item.descricao}</td>
                <td>{item.quantidade}</td>
                <td>R$ {item.valorUnitario.toFixed(2)}</td>
                <td>R$ {item.valorTotal.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Total geral */}
      <h2 style={{ marginTop: "20px" }}>
       Total Geral: R$ {totalGeral.toFixed(2)}
      </h2>
    </div>
  );
}

export default App;