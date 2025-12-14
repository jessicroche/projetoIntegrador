import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { Box, CircularProgress, Typography } from "@mui/material";
import { AppProvider } from '@toolpad/core/AppProvider';
import { DashboardLayout } from '@toolpad/core/DashboardLayout';

import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person'; 
import MedicalServicesIcon from '@mui/icons-material/MedicalServices'; 
import BadgeIcon from '@mui/icons-material/Badge'; 
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'; 
import ArticleIcon from '@mui/icons-material/Article';
import LogoutIcon from '@mui/icons-material/Logout';

import Login from "./Login";
import Perfil from "./Perfil";
import Dashboard from "./Dashboard";
import Pacientes from "./Pacientes";
import Medicos from "./Medicos";
import Funcionarios from "./Funcionarios";
import Consultas from "./Consultas";
import Exames from "./Exames";

export default function App() {
    const [session, setSession] = useState(null);
    const [permissoes, setPermissoes] = useState([]);
    
    const [pathname, setPathname] = useState('/perfil');

    const handleLogin = (success, email, type, token) => {
        if (success) {
            localStorage.setItem("token", token);
            localStorage.setItem("userEmail", email);
            localStorage.setItem("userType", type);
            
            setSession({
                user: {
                    name: email,
                    email: email,
                    image: '',
                },
                type: type
            });
            
            buscarPermissoes(email, token);
        } else {
            handleLogout();
        }
    };

    const handleLogout = () => {
        setSession(null);
        setPermissoes([]);
        localStorage.clear();
        setPathname('/login');
    };

    const buscarPermissoes = async (email, token) => {
        try {
            const res = await axios.get(`http://localhost:3002/usuario_permissao/usuario/${email}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setPermissoes(res.data.permissoes || []);
        } catch (e) { console.error(e); }
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        const email = localStorage.getItem("userEmail");
        const type = localStorage.getItem("userType");
        if (token && email) {
            handleLogin(true, email, type, token);
        }
    }, []);

    const navigation = useMemo(() => {
        if (!session) return [];

        const temPermissao = (p) => permissoes.some(x => x.Permissao && x.Permissao.descricao === p);
        const tipo = session.type;

        const nav = [
            { kind: 'header', title: 'Principal' }, // Divisor
            { segment: 'perfil', title: 'Meu Perfil', icon: <PersonIcon /> },
        ];

        if (temPermissao('VISUALIZAR_PACIENTES') || temPermissao('VISUALIZAR_MEDICOS')) {
            nav.push({ segment: 'dashboard', title: 'Dashboard', icon: <DashboardIcon /> });
        }
        if (temPermissao('VISUALIZAR_PACIENTES')) {
            nav.push({ segment: 'pacientes', title: 'Pacientes', icon: <PersonIcon /> });
        }
        if (temPermissao('VISUALIZAR_MEDICOS')) {
            nav.push({ segment: 'medicos', title: 'Médicos', icon: <MedicalServicesIcon /> });
        }
        if (tipo === 'FUNCIONARIO') {
            nav.push({ segment: 'funcionarios', title: 'Funcionários', icon: <BadgeIcon /> });
        }
        if (temPermissao('VISUALIZAR_CONSULTAS') || temPermissao('GERENCIAR_CONSULTAS') || temPermissao('VISUALIZAR_CONSULTAS_PROPRIAS')) {
            nav.push({ segment: 'consultas', title: 'Consultas', icon: <CalendarMonthIcon /> });
        }
        if (temPermissao('VISUALIZAR_EXAMES') || temPermissao('GERENCIAR_EXAMES') || temPermissao('VISUALIZAR_EXAMES_PROPRIOS')) {
            nav.push({ segment: 'exames', title: 'Exames', icon: <ArticleIcon /> });
        }
        
        nav.push({ kind: 'divider' });
        nav.push({ segment: 'logout', title: 'Sair', icon: <LogoutIcon />, action: handleLogout });

        return nav;
    }, [session, permissoes]);

    const router = useMemo(() => {
        return {
            pathname,
            searchParams: new URLSearchParams(),
            navigate: (path) => {
                if (path === '/logout') {
                     handleLogout();
                } else {
                    setPathname(String(path));
                }
            },
        };
    }, [pathname]);

    const renderContent = () => {
        switch (pathname) {
            case '/perfil': return <Perfil />;
            case '/dashboard': return <Dashboard />;
            case '/pacientes': return <Pacientes />;
            case '/medicos': return <Medicos />;
            case '/funcionarios': return <Funcionarios />;
            case '/consultas': return <Consultas permissoes={permissoes} tipoUsuario={session?.type} />;
            case '/exames': return <Exames permissoes={permissoes} tipoUsuario={session?.type} />;
            default: return <Perfil />; 
        }
    };

    if (!session) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f5f5f5">
                <Login handleLogin={handleLogin} />
            </Box>
        );
    }

    return (
        <AppProvider
            navigation={navigation}
            router={router}
            branding={{
                title: 'Clínica App',
                logo: <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/7dd702d9-2cf1-40a6-a4a8-e3ce9a2aa249/de82i78-c5cb3870-e6c9-4974-9817-466556af806e.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi83ZGQ3MDJkOS0yY2YxLTQwYTYtYTRhOC1lM2NlOWEyYWEyNDkvZGU4Mmk3OC1jNWNiMzg3MC1lNmM5LTQ5NzQtOTgxNy00NjY1NTZhZjgwNmUucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.4hyKJTb_H9-K62v_NpeHwDnfJxVlxGNowqEMLIGXups" alt="logo" />, 
            }}
            session={session}
            authentication={{ signIn: () => {}, signOut: handleLogout }}
        >
            <DashboardLayout>
                <Box sx={{ p: 3 }}>
                    {renderContent()}
                </Box>
            </DashboardLayout>
        </AppProvider>
    );
}