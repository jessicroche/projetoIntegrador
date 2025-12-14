import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export default function Pacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({ 
    nome: "", 
    email_usuario: "", 
    cpf: "", 
    data_nascimento: "",
  });

  const columns = [
    { field: "nome", headerName: "Nome", flex: 1, minWidth: 150 },
    { field: "email_usuario", headerName: "Email", flex: 1, minWidth: 200 },
    { field: "cpf", headerName: "CPF", width: 140 },
    { 
      field: "data_nascimento", 
      headerName: "Nascimento", 
      width: 120,
      valueFormatter: (params) => {
          if (!params.value) return "";
          try { return new Date(params.value).toLocaleDateString('pt-BR'); }
          catch { return params.value; }
      }
    },
    { 
      field: "acoes", 
      headerName: "Ações", 
      width: 200,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" size="small" color="primary" onClick={() => handleEdit(params.row)}>Editar</Button>
          <Button variant="outlined" size="small" color="error" onClick={() => handleDelete(params.row.cpf)}>Excluir</Button>
        </Stack>
      )
    }
  ];

const fetchPacientes = async () => {
    try {
      const token = localStorage.getItem("token");
      
      if (!token) {
          console.error("PARE! Não há token no localStorage. Faça login novamente.");
          alert("Sessão expirada. Faça login novamente.");
          return;
      }
      console.log("Token sendo usado:", token);

      const res = await axios.get("http://localhost:3002/paciente/todos", {
          headers: { Authorization: `Bearer ${token}` }
      }); 
      
      const dados = res.data.pacientes || res.data;
      setPacientes(Array.isArray(dados) ? dados : []);
    } catch (error) { 
        console.error("Erro no fetch:", error);
        if (error.response && error.response.status === 401) {
            alert("Sessão inválida (401). O token foi rejeitado pelo servidor.");
        }
    }
  };

  useEffect(() => { fetchPacientes(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este paciente?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3002/paciente/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("Paciente excluído com sucesso!");
      fetchPacientes();
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir: " + (error.response?.data?.message || error.message));
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.cpf);
    const dataFormatada = row.data_nascimento ? row.data_nascimento.split('T')[0] : "";
    setForm({
      nome: row.nome,
      email_usuario: row.email_usuario || row.email, 
      cpf: row.cpf,
      data_nascimento: dataFormatada,
    });
    setOpen(true); 
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null); 
    setForm({ nome: "", email_usuario: "", cpf: "", data_nascimento: "" });
  };

  const handleSave = async () => {
    if (!editingId) return;
    try {
      if (!form.nome || !form.cpf || !form.email_usuario || !form.data_nascimento) {
          alert("Preencha todos os campos obrigatórios!");
          return;
      }
      
      const token = localStorage.getItem("token"); // Token aqui também
      await axios.put(`http://localhost:3002/paciente/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("Paciente atualizado com sucesso!");
      
      handleClose();
      fetchPacientes();
    } catch (error) { 
        console.error(error);
        const msg = error.response?.data?.message || error.message;
        alert("Erro ao salvar: " + msg); 
    }
  };

  return (
    <Box sx={{ height: 500, width: '100%', p: 2 }}>
      <DataGrid rows={pacientes} columns={columns} getRowId={(row) => row.cpf || Math.random()} disableSelectionOnClick />
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Editar Paciente</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 300 }}>
          <TextField label="Nome Completo" fullWidth value={form.nome} onChange={(e) => setForm({...form, nome: e.target.value})} />
          <TextField label="Email" fullWidth disabled={true} value={form.email_usuario} onChange={(e) => setForm({...form, email_usuario: e.target.value})} />
          <TextField label="CPF" fullWidth value={form.cpf} disabled={true} onChange={(e) => setForm({...form, cpf: e.target.value})} />
          <TextField type="date" label="Data Nascimento" fullWidth value={form.data_nascimento} onChange={(e) => setForm({...form, data_nascimento: e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">Salvar Alterações</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}