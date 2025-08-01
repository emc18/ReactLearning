import React from "react";
import '../Styles/Expresions.css';

const multuplicar = (a,b) => {return a * b;};

const Expresiones = (props) =>
{
    const { nombre, edad} = props;
    const fecha = new Date();

    const fechaActual = fecha.toLocaleDateString();

    return (
        <div className="container">
            <label>Nombre: {nombre}</label>
            <label>Edad: {edad}</label>
            <label className="date-font-view">Fecha Actual: {fechaActual}</label>

            <label>La suma de 10 + 5 es: {10 + 5}</label>
            <label className="date-font-view">La multiplicación de 10 * 5 es: {multuplicar(10, 5)}</label>
        </div>
    )
}

export default Expresiones;