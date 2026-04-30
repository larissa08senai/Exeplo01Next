import Image from 'next/image';
import React from 'react';


export default function Sobre() {
    return (
            
                
            
            <main>
                <div className="sobre"
                style={{
                    backgroundImage: 'url(/faixa.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    padding: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    textAlign: 'center',
                }}>
                    <h1 
                    style={{
                        color: 'black',
                        fontSize: '20px',
                        fontWeight: 'bold',
                    }}
                    >Sobre mim</h1>
                </div>
                <h2>Sou Larissa Aparecida Pereira de Siqueira</h2>
                <p>Sou estudante de Desenvolvimento de sistemas no SENAI</p>
                <p className='heart'>♥</p>
            </main>  
        
    );
}
