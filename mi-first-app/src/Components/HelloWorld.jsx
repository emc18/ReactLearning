
import React from 'react';
import '../Styles/HelloWorld.css';

function HelloWorld({ name }) {
    return (
        <div className="hello-world-container">
            <h2 className="hello-world-title">Hola {name}, hiciste tu primer componente de React!</h2>
            <img 
                src="https://www.strausscenter.org/wp-content/uploads/Elazari_hacker_square-1536x1514.jpg.webp" 
                alt="React Logo" 
                className="hello-world-image"
                style={{ width: '100px', height: '100px' }} 
            />
        </div>
    );
}

export default HelloWorld;