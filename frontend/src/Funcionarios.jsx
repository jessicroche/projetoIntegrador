import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export default function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({ 
    nome: "", 
    email_usuario: "", 
    cpf: "", 
  });

  const columns = [
    { field: "nome", headerName: "Nome", flex: 1, minWidth: 150 },
    { field: "email_usuario", headerName: "Email", flex: 1, minWidth: 200 },
    { field: "cpf", headerName: "CPF", width: 140 },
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

  const fetchFuncionarios = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3002/funcionario/todos", {
          headers: { Authorization: `Bearer ${token}` }
      }); 

      const dados = res.data.funcionarios || res.data;
      setFuncionarios(Array.isArray(dados) ? dados : []);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchFuncionarios(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este funcionario?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3002/funcionario/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("funcionario excluído com sucesso!");
      fetchFuncionarios();
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir: " + (error.response?.data?.message || error.message));
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.cpf);
    setForm({
      nome: row.nome,
      email_usuario: row.email_usuario || row.email, 
      cpf: row.cpf,
    });
    setOpen(true); 
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null); 
    setForm({ nome: "", email_usuario: "", cpf: ""});
  };

  const handleSave = async () => {
    if (!editingId) return;
    try {
      if (!form.nome || !form.cpf || !form.email_usuario) {
          alert("Preencha todos os campos obrigatórios!");
          return;
      }
      
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:3002/funcionario/${editingId}`, form, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("funcionario atualizado com sucesso!");
      
      handleClose();
      fetchFuncionarios();
    } catch (error) { 
        console.error(error);
        const msg = error.response?.data?.message || error.message;
        alert("Erro ao salvar: " + msg); 
    }
  };

  return (
    <Box sx={{ height: 500, width: '100%', p: 2 }}>
      <DataGrid 
        rows={funcionarios} 
        columns={columns} 
        getRowId={(row) => row.cpf || Math.random()} 
        disableSelectionOnClick
      />
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Editar funcionario</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 300 }}>
          <TextField label="Nome Completo" fullWidth value={form.nome} onChange={(e) => setForm({...form, nome: e.target.value})} />
          <TextField label="Email" fullWidth disabled={true} value={form.email_usuario} onChange={(e) => setForm({...form, email_usuario: e.target.value})} />
          <TextField label="CPF" fullWidth value={form.cpf} disabled={true} onChange={(e) => setForm({...form, cpf: e.target.value})} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">Salvar Alterações</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}