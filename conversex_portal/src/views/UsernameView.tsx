import React, { useState, useEffect, useRef } from 'react';
import './UsernameView.css';

interface UsernameViewProps {
    onBack: () => void;
    onSubmit: (username: string) => void;
}

const UsernameView: React.FC<UsernameViewProps> = ({ onBack, onSubmit }) => {
    const [username, setUsername] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        // RNF-04: Despliegue automático del teclado al detectar el foco
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim()) {
            // RF-03: Validar antes de avanzar (simulated for now)
            onSubmit(username);
        }
    };

    return (
        <div className="username-view">
            {/* RIU-04: Botón Volver - Icono de flecha enmarcado */}
            <button className="back-button" onClick={onBack} aria-label="Volver">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>

            <form className="username-form" onSubmit={handleSubmit}>
                {/* RNF-03: Micro-copy empático */}
                <h1 className="username-title">¿Quién va a jugar?</h1>

                {/* RIU-03: Campo de Entrada - Caja de texto blanca con bordes redondeados */}
                <div className="input-container">
                    <input
                        ref={inputRef}
                        type="text"
                        className="username-input"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Escribe tu nombre..."
                    />
                    {/* Optional arrow to submit if desired, or just enter */}
                    <button type="submit" className="submit-arrow" disabled={!username.trim()}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UsernameView;
