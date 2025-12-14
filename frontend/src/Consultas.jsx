import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Stack, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

export default function Consultas({ permissoes }) {
  const [consultas, setConsultas] = useState([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    cpf_paciente: "",
    crm_medico: "",
    cpf_funcionario: "",
    data_hora: "",
    estado: "" 
  });

  const temPermissaoGerenciar = () => {
      if (!permissoes) return false;
      return permissoes.some(p => p.Permissao.descricao === 'GERENCIAR_CONSULTAS');
  };

  const podeVisualizar = () => {
      if (!permissoes) return false;
      return permissoes.some(p => 
          p.Permissao.descricao === 'VISUALIZAR_CONSULTAS' || 
          p.Permissao.descricao === 'VISUALIZAR_CONSULTAS_PROPRIAS'
      );
  };

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "data_hora", headerName: "Data/Hora", width: 200,
      valueFormatter: (params) => {
         if(!params.value) return "";
         return new Date(params.value).toLocaleString('pt-BR');
      }
    },
    { field: "crm_medico", headerName: "Médico (CRM)", width: 150 },
    { field: "cpf_paciente", headerName: "Paciente (CPF)", width: 150 },
    { field: "cpf_funcionario", headerName: "Func. Resp.", width: 150 },
    { field: "estado", headerName: "Estado", width: 120 },
    { 
      field: "acoes", 
      headerName: "Ações", 
      width: 200,
      renderCell: (params) => (
        temPermissaoGerenciar() ? (
            <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small" color="primary" onClick={() => handleEdit(params.row)}>Editar</Button>
            <Button variant="outlined" size="small" color="error" onClick={() => handleDelete(params.row.id)}>Excluir</Button>
            </Stack>
        ) : <span>Visualizar</span>
      )
    }
  ];

  const fetchConsultas = async () => {
    if (!podeVisualizar()) {
        console.log("Sem permissão para visualizar consultas.");
        return;
    }

    try {
      const token = localStorage.getItem("token");
      
      const res = await axios.get("http://localhost:3002/consulta/todas", {
          headers: { Authorization: `Bearer ${token}` }
      });
      
      const listaRecebida = res.data.consultas || res.data;
      
      if (Array.isArray(listaRecebida)) {
          setConsultas(listaRecebida);
      } else {
          console.error("Formato inesperado recebido:", res.data);
          setConsultas([]); 
      }

    } catch (error) { 
      console.error("Erro ao buscar lista:", error); 
      if (error.response && error.response.status === 401) {
          alert("Sua sessão expirou. Faça login novamente.");
      }
    }
  };

  useEffect(() => { fetchConsultas(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir esta consulta?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3002/consulta/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
      });
      alert("Consulta excluída com sucesso!");
      fetchConsultas();
    } catch (error) {
      alert("Erro ao excluir: " + (error.response?.data?.message || error.message));
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.id);
    let dataFormatada = "";
    if (row.data_hora) {
        const date = new Date(row.data_hora);
        date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
        dataFormatada = date.toISOString().slice(0, 16);
    }
    setForm({
      cpf_paciente: row.cpf_paciente,
      crm_medico: row.crm_medico,
      cpf_funcionario: row.cpf_funcionario || "", 
      data_hora: dataFormatada,
      estado: row.estado || "Agendada"
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    setForm({ cpf_paciente: "", crm_medico: "", cpf_funcionario: "", data_hora: "", estado: "" });
  };

  const handleSave = async () => {
    try {
      if (!form.cpf_funcionario || !form.crm_medico || !form.cpf_paciente) {
          alert("Preencha CPF do Funcionário, CRM do Médico e CPF do Paciente!");
          return;
      }

      const payload = {
         crm_medico: form.crm_medico,
         cpf_paciente: form.cpf_paciente,
         cpf_funcionario: form.cpf_funcionario,
         data_hora: form.data_hora,
         estado: form.estado 
      };

      const token = localStorage.getItem("token");
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (editingId) {
        await axios.put(`http://localhost:3002/consulta/${editingId}`, payload, config);
        alert("Consulta atualizada com sucesso!");
      } else {
        await axios.post("http://localhost:3002/consulta", payload, config);
        alert("Consulta agendada com sucesso!");
      }

      handleClose();
      fetchConsultas(); 

    } catch (error) { 
      console.error("Erro ao salvar:", error);
      const msg = error.response?.data?.message || error.message;
      alert(`Erro: ${msg}`);
    }
  };
  
  return (
    <Box sx={{ height: 600, width: '100%', padding: 2 }}>
      
      {temPermissaoGerenciar() ? (
          <Button variant="contained" sx={{ mb: 2 }} onClick={() => { handleClose(); setOpen(true); }}>
            Nova Consulta
          </Button>
      ) : (
          <Typography variant="body2" sx={{mb: 2, color: 'gray'}}>
              Você está apenas visualizando consultas.
          </Typography>
      )}

      <DataGrid 
        rows={consultas} 
        columns={columns} 
        getRowId={(row) => row.id}
        disableSelectionOnClick
      />

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editingId ? "Editar Consulta" : "Agendar Consulta"}</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, minWidth: 300 }}>
          <TextField label="CPF Paciente" variant="outlined" fullWidth value={form.cpf_paciente} onChange={e => setForm({...form, cpf_paciente: e.target.value})} />
          <TextField label="CRM Médico" variant="outlined" fullWidth value={form.crm_medico} onChange={e => setForm({...form, crm_medico: e.target.value})} />
          <TextField label="CPF Funcionário" variant="outlined" placeholder="Quem está agendando?" fullWidth value={form.cpf_funcionario} onChange={e => setForm({...form, cpf_funcionario: e.target.value})} />
          <TextField type="datetime-local" variant="outlined" fullWidth value={form.data_hora} onChange={e => setForm({...form, data_hora: e.target.value})} />
           {editingId && (
              <TextField label="Estado" variant="outlined" fullWidth value={form.estado} onChange={e => setForm({...form, estado: e.target.value})} />
           )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">
            {editingId ? "Salvar Alterações" : "Confirmar Agendamento"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}