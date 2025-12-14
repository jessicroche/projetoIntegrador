import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Grid, Card, CardContent, Typography, CircularProgress, Alert } from "@mui/material";

import PeopleIcon from '@mui/icons-material/People';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ArticleIcon from '@mui/icons-material/Article';
import BadgeIcon from '@mui/icons-material/Badge';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    pacientes: 0,
    medicos: 0,
    funcionarios: 0,
    consultas: 0,
    exames: 0
  });

  const userType = localStorage.getItem("userType");

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const baseUrl = "http://localhost:3002";

      const [resPacientes, resMedicos, resFuncionarios, resConsultas, resExames] = await Promise.all([
        
        axios.get(`${baseUrl}/paciente/todos`, config).catch((err) => { 
            console.error("Erro Pacientes:", err); return { data: [] }; 
        }), 
        
        axios.get(`${baseUrl}/medico/todos`, config).catch((err) => { 
            console.error("Erro Médicos:", err); return { data: [] }; 
        }),
        
        axios.get(`${baseUrl}/funcionario/todos`, config).catch((err) => { 
            console.error("Erro Funcionários:", err); return { data: [] }; 
        }),
        
        axios.get(`${baseUrl}/consulta/todas`, config).catch((err) => { 
            console.error("Erro Consultas:", err); return { data: [] }; 
        }), 
        
        axios.get(`${baseUrl}/exame/todos`, config).catch((err) => { 
            console.error("Erro Exames:", err); return { data: [] }; 
        })
      ]);

      const contar = (res, chave) => {
        const dados = res.data[chave] || res.data || [];
        return Array.isArray(dados) ? dados.length : 0;
      };

      setStats({
        pacientes: contar(resPacientes, 'pacientes'),
        medicos: contar(resMedicos, 'medicos'),
        funcionarios: contar(resFuncionarios, 'funcionarios'),
        consultas: contar(resConsultas, 'consultas'),
        exames: contar(resExames, 'exames'),
      });

    } catch (error) {
      console.error("Erro geral na dashboard:", error);
      setError("Erro ao carregar dados. Verifique sua conexão.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userType === 'FUNCIONARIO') {
        fetchData();
    }
  }, [userType]);

  const StatCard = ({ title, value, color, icon }) => (
    <Card sx={{ minWidth: 200, bgcolor: color, color: 'white', position: 'relative', overflow: 'hidden', boxShadow: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
                <Typography sx={{ fontSize: 14, opacity: 0.9, fontWeight: 500 }} gutterBottom>
                {title}
                </Typography>
                <Typography variant="h3" fontWeight="bold">
                {value}
                </Typography>
            </Box>
            {/* Ícone decorativo semi-transparente */}
            <Box sx={{ opacity: 0.3, transform: 'scale(1.5)', mt: 1, mr: 1 }}>
                {icon}
            </Box>
        </Box>
      </CardContent>
    </Card>
  );

  if (userType !== 'FUNCIONARIO') {
      return (
        <Alert severity="error" sx={{ mt: 4 }}>
            Acesso Negado: Apenas funcionários podem visualizar a Dashboard Administrativa.
        </Alert>
      );
  }

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" gutterBottom component="div" sx={{ mb: 4, fontWeight: 'bold', color: '#333' }}>
        Painel de Controle
      </Typography>
      
      {error && <Alert severity="warning" sx={{ mb: 3 }}>{error}</Alert>}

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard 
            title="Pacientes" 
            value={stats.pacientes} 
            color="#1976d2" 
            icon={<PeopleIcon fontSize="large" />} 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard 
            title="Consultas" 
            value={stats.consultas} 
            color="#2e7d32" 
            icon={<CalendarMonthIcon fontSize="large" />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard 
            title="Exames" 
            value={stats.exames} 
            color="#ed6c02" 
            icon={<ArticleIcon fontSize="large" />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <StatCard 
            title="Médicos" 
            value={stats.medicos} 
            color="#9c27b0" 
            icon={<MedicalServicesIcon fontSize="large" />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
          <StatCard 
            title="Equipe (Funcionários)" 
            value={stats.funcionarios} 
            color="#455a64" 
            icon={<BadgeIcon fontSize="large" />}
          />
        </Grid>
      </Grid>
    </Box>
  );
}