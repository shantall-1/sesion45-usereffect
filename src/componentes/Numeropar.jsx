import { useState } from "react";

export function Numeropar() {
    const [numero, setNumero] = useState("");

    const num = parseInt(numero, 10);
    let resultado = "";
    if (numero !== "") {
        resultado = isNaN(num)
            ? "Por favor ingresa un número válido"
            : num % 2 === 0
            ? "Par"
            : "Impar";
    }

    return (
        <div className="par-outer">
            <div className="par-container">
                <h1 className="par-title">¿Par o impar?</h1>
                <input
                    type="text"
                    value={numero}
                    onChange={(e) => setNumero(e.target.value)}
                    placeholder="Ingresa un número"
                    className="par-input"
                />
                {resultado && (
                    <p className={`par-resultado ${resultado === "Par" ? "par" : resultado === "Impar" ? "impar" : "invalido"}`}>
                        {resultado === "Par" || resultado === "Impar"
                            ? `El número es: ${resultado}`
                            : resultado}
                    </p>
                )}
            </div>
        </div>
    );
}