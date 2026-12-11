
// GENETICS LAB
// Calculadora de genética mendeliana

function calcularPunnett() {

    // 1. Obtener los genotipos parentales

    const padre = document.getElementById("padre").value;
    const madre = document.getElementById("madre").value;

    // 2. Separar los alelos

    const gametosPadre = padre.split("");
    const gametosMadre = madre.split("");

    // 3. Inicializar los contadores

    let conteo = {
        AA: 0,
        Aa: 0,
        aa: 0
    };

    // 4. Construir el cuadro de Punnett

    let tabla = "<table>";

    tabla += "<tr><th>×</th>";

    gametosMadre.forEach(alelo => {
        tabla += `<th>${alelo}</th>`;
    });

    tabla += "</tr>";

    gametosPadre.forEach(aleloPadre => {

        tabla += `<tr><th>${aleloPadre}</th>`;

        gametosMadre.forEach(aleloMadre => {

            let genotipo = 
                (aleloPadre + aleloMadre)
                .split("")
                .sort()
                .join("");

            conteo[genotipo]++;

            tabla += `
                <td class="${genotipo}">
                    ${genotipo}
                </td>
            `;

        });

        tabla += "</tr>";

    });

    tabla += "</table>";

    document.getElementById("cuadroPunnett")
        .innerHTML = tabla;

    // 5. Calcular probabilidades genotípicas

    const total = 4;

    const porcentajeAA = conteo.AA / total * 100;
    const porcentajeAa = conteo.Aa / total * 100;
    const porcentajeaa = conteo.aa / total * 100;

    document.getElementById("genotipos").innerHTML = `

        <p>
            <strong>AA - Homocigoto dominante:</strong>
            ${porcentajeAA}%
        </p>

        <p>
            <strong>Aa - Heterocigoto:</strong>
            ${porcentajeAa}%
        </p>

        <p>
            <strong>aa - Homocigoto recesivo:</strong>
            ${porcentajeaa}%
        </p>

    `;

    // 6. Calcular probabilidades fenotípicas

    const dominante = porcentajeAA + porcentajeAa;
    const recesivo = porcentajeaa;

    document.getElementById("fenotipos").innerHTML = `

        <p>
            <strong>Fenotipo dominante:</strong>
            ${dominante}%
        </p>

        <p>
            <strong>Fenotipo recesivo:</strong>
            ${recesivo}%
        </p>

    `;

}

// 7. Ejecutar al cargar la página

document.addEventListener(
    "DOMContentLoaded",
    calcularPunnett
);
