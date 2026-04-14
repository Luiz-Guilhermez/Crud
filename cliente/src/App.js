import "./App.css"; 
import { useState, useEffect } from "react";

function App() {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: ""
  });

  const [usuarios, setUsuarios] = useState([]);
  const [editando, setEditando] = useState(null);

  const API = "http://localhost:3000/usuarios";

  const fetchUsuarios = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setUsuarios(data);
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editando) {
      await fetch(`${API}/${editando}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });
      setEditando(null);
    } else {
      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });
    }

    setForm({ nome: "", email: "", telefone: "" });
    fetchUsuarios();
  };

  const deletar = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });
    fetchUsuarios();
  };

  const editar = (usuario) => {
    setForm({
      nome: usuario.nome,
      email: usuario.email,
      telefone: usuario.telefone
    });
    setEditando(usuario.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>CRUD Usuários</h2>
      <div>
        <input
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="telefone"
          placeholder="Telefone"
          value={form.telefone}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>
          {editando ? "Atualizar" : "Cadastrar"}
        </button>
      </div>

      <hr />
      {usuarios.map((u) => (
        <div key={u.id} style={{ marginBottom: "10px" }}>
          <strong>{u.nome}</strong> - {u.email} - {u.telefone}
          <br />
          <button onClick={() => editar(u)}>Editar</button>
          <button onClick={() => deletar(u.id)}>Excluir</button>
        </div>
      ))}
    </div>
  );
}

export default App;