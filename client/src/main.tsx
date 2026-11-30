import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "primereact/resources/themes/lara-light-indigo/theme.css"; //theme
import "primereact/resources/primereact.min.css"; //core css
import { PrimeReactProvider } from "primereact/api";
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import { CartProvider } from '@/context/CartContext.tsx';
import { AuthProvider } from '@/context/AuthContext.tsx';
import { BrowserRouter } from "react-router-dom";


createRoot(document.getElementById('root')!).render(
  <StrictMode> {/* Componente padrao do react*/}
    <BrowserRouter> {/*responsavel por disponibilizar o sistema de roteamento para seus componentes ou seja o useNavigate, useParamas, useLocation, Link, Route, Navigate*/} 
      <PrimeReactProvider> 
        <AuthProvider> {/*Disponibiliza os estados e funcoes de autenticacao para os componentes filhos*/}
          <CartProvider>{/*Disponibiliza os estados e funcoes do carrinho para os componentes filhos*/}
            <App />{/*Filhos*/}
          </CartProvider>
        </AuthProvider>
      </PrimeReactProvider>
    </BrowserRouter>
  </StrictMode>,
)
