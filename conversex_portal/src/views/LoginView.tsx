import React from 'react';
import './LoginView.css';

const LoginView: React.FC = () => {
    return (
        <div className="login-view">
            <header className="login-header">
                <div className="logo-placeholder">
                    {/* RIU-01: Logotipo Central - Imagen enmarcada en blanco con bordes redondeados */}
                    <span className="logo-text">LOGO</span>
                </div>
            </header>

            <main className="login-body">
                {/* RIU-02: Botonera Principal - Botones amarillos centrados verticalmente */}
                <div className="button-group">
                    <button className="primary-button" onClick={() => console.log('Crear Partida')}>
                        Crear Partida
                    </button>
                    <div className="spacer"></div>
                    <button className="primary-button" onClick={() => console.log('Unirme')}>
                        Unirme
                    </button>
                </div>
            </main>

            <footer className="login-footer">
                {/* RF-02: Acceso a créditos y sitio web oficial */}
                <a href="#credits" className="footer-link">Créditos</a>
                <span className="separator">•</span>
                <a href="https://conversex.com" target="_blank" rel="noopener noreferrer" className="footer-link">
                    Sitio Web Oficial
                </a>
            </footer>
        </div>
    );
};

export default LoginView;
