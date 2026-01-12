//4.	Del siguiente arreglo identificar si el número es par o impar. Se solicita generar un nuevo arreglo que remplace el número por las palabras correspondiente:
//Si es número par, colocar par

//Si es número impar, colocar impar
//const numeros = [1,2,3,4]

export const Ejercicio4 = () => {
    const numeros: number[] = [1, 2, 3, 4];

    const numerosParImpar: string[] = numeros.map((numero: number) =>
        numero % 2 === 0 ? "par" : "impar"
    );

    return (
        <div>
            <h4>
                4. Del siguiente arreglo identificar si el número es par o impar.
                const numeros = [1, 2, 3, 4]
            </h4>
            <span>
            Los siguientes números son: {JSON.stringify(numerosParImpar, null, 2)}
            </span>
        </div>
    );
};
