import "./style.css";
import { useEffect, useState } from "react";
import api from "../../services/api";
import { FaTrashAlt, FaPen } from "react-icons/fa";





function Dashboard() {
  const [lista, setLista] = useState([]);
  const [novo, setNovo] = useState({ nome: "", idade: "", email: "" });
  const [emEdicao, setEmEdicao] = useState(null);

  async function carregarUsuarios() {
    try {
      const { data } = await api.get("/cadastro");
      setLista(data);
    } catch (err) {
      console.error("Erro ao carregar:", err);
    }
  }

  async function adicionar() {
    if (!validarCampos(novo)) return;
    try {
      const { data } = await api.post("/cadastro", {
        ...novo,
        idade: Number(novo.idade),
      });
      setLista([...lista, data]);
      setNovo({ nome: "", idade: "", email: "" });
    } catch (err) {
      console.error("Erro ao adicionar:", err);
    }
  }

  async function remover(id) {
    if (!window.confirm("Tem certeza que deseja remover?")) return;
    try {
      await api.delete(`/cadastro/${id}`);
      setLista(lista.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Erro ao excluir:", err);
    }
  }

  async function salvarEdicao() {
    if (!validarCampos(emEdicao)) return;
    try {
      const { data } = await api.put(`/cadastro/${emEdicao.id}`, {
        nome: emEdicao.nome,
        email: emEdicao.email,
        idade: Number(emEdicao.idade),
      });
      setLista(lista.map((i) => (i.id === data.id ? data : i)));
      setEmEdicao(null);
    } catch (err) {
      console.error("Erro ao atualizar:", err);
    }
  }

  function validarCampos({ nome, idade, email }) {
    if (!nome || !idade || !email) {
      alert("Preencha todos os campos!");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Email inválido!");
      return false;
    }
    if (Number(idade) < 0 || !Number.isInteger(Number(idade))) {
      alert("Idade inválida!");
      return false;
    }
    return true;
  }

  useEffect(() => {
    carregarUsuarios();
  }, []);

  return (
    <div className="wrapper">
      <form onSubmit={(e) => e.preventDefault()}>
        <h1>Gerenciamento de Usuários</h1>

        <input
          type="text"
          placeholder="Nome"
          value={novo.nome}
          onChange={(e) => setNovo({ ...novo, nome: e.target.value })}
        />
        <input
          type="number"
          placeholder="Idade"
          value={novo.idade}
          onChange={(e) => setNovo({ ...novo, idade: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={novo.email}
          onChange={(e) => setNovo({ ...novo, email: e.target.value })}
        />

        <button type="button" onClick={adicionar}>
          Adicionar
        </button>
      </form>

      <div className="lista">
        {lista.length === 0 && <p>Nenhum usuário encontrado</p>}

        {lista.map((u) => (
          <div key={u.id} className="caixa">
            <div className="dados">
              <p><strong>Nome:</strong> {u.nome}</p>
              <p><strong>Idade:</strong> {u.idade}</p>
              <p><strong>Email:</strong> {u.email}</p>
            </div>

            <div className="acoes">
              <button onClick={() => remover(u.id)}>
                <FaTrashAlt />
              </button>
              <button onClick={() => setEmEdicao({ ...u, idade: u.idade.toString() })}>
                <FaPen />
              </button>
            </div>
          </div>
        ))}
      </div>

      {emEdicao && (
        <div className="modal">
          <div className="conteudo-modal">
            <h2>Editar</h2>
            <input
              type="text"
              value={emEdicao.nome}
              onChange={(e) => setEmEdicao({ ...emEdicao, nome: e.target.value })}
            />
            <input
              type="number"
              value={emEdicao.idade}
              onChange={(e) => setEmEdicao({ ...emEdicao, idade: e.target.value })}
            />
            <input
              type="email"
              value={emEdicao.email}
              onChange={(e) => setEmEdicao({ ...emEdicao, email: e.target.value })}
            />
            <div className="botoes-modal">
              <button onClick={salvarEdicao}>Salvar</button>
              <button onClick={() => setEmEdicao(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;