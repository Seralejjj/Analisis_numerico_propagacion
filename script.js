// La lógica del script.js es la misma que en la respuesta anterior.
// La lógica de cálculo no se ve afectada por los cambios de diseño.

// Función para resolver el Ejercicio 1 (Decaimiento del Carbono-14)
function resolverEjercicio1() {
    const vidaMedia = parseFloat(document.getElementById('vidaMedia').value);
    const porcentajeRestante = parseFloat(document.getElementById('porcentajeRestante').value) / 100;

    if (isNaN(vidaMedia) || isNaN(porcentajeRestante) || porcentajeRestante <= 0 || porcentajeRestante > 1) {
        alert("Por favor, ingrese valores numéricos válidos. El porcentaje debe estar entre 0 y 100.");
        return;
    }

    const k = Math.log(0.5) / vidaMedia;
    const t = Math.log(porcentajeRestante) / k;
    const edad = Math.round(t);

    const resultadoDiv = document.getElementById('resultado1');
    resultadoDiv.innerHTML = `
        <p><strong>Cálculos:</strong></p>
        <p>k ≈ ${k.toFixed(6)}</p>
        <p>t ≈ ${t.toFixed(2)} años</p>
        <br>
        <p><strong>Resultado Final:</strong></p>
        <p>La edad estimada es de <strong>${edad} años</strong>.</p>
    `;
    resultadoDiv.classList.add('show');
}

// Función para resolver el Ejercicio 2 (Ley de Enfriamiento de Newton)
function resolverEjercicio2() {
    const Ts = parseFloat(document.getElementById('tempAmbiente').value);
    const T1_medicion = parseFloat(document.getElementById('temp1').value);
    const T2_medicion = parseFloat(document.getElementById('temp2').value);
    const T_muerte = parseFloat(document.getElementById('tempMuerte').value);

    if (isNaN(Ts) || isNaN(T1_medicion) || isNaN(T2_medicion) || isNaN(T_muerte)) {
        alert("Por favor, ingrese valores numéricos válidos.");
        return;
    }

    const k = -Math.log((T2_medicion - Ts) / (T1_medicion - Ts));
    const t_horas = Math.log((T1_medicion - Ts) / (T_muerte - Ts)) / -k;
    
    if (isNaN(k) || isNaN(t_horas)) {
        alert("Los datos proporcionados no son coherentes para realizar el cálculo. Verifique las temperaturas.");
        return;
    }

    const horasEnteras = Math.floor(t_horas);
    const minutos = Math.round((t_horas - horasEnteras) * 60);

    const resultadoDiv = document.getElementById('resultado2');
    resultadoDiv.innerHTML = `
        <p><strong>Cálculos:</strong></p>
        <p>k ≈ ${k.toFixed(4)}</p>
        <p>Tiempo transcurrido ≈ ${t_horas.toFixed(2)} horas</p>
        <br>
        <p><strong>Resultado Final:</strong></p>
        <p>La muerte ocurrió aproximadamente <strong>${horasEnteras} horas y ${minutos} minutos</strong> antes de la primera medición.</p>
    `;
    resultadoDiv.classList.add('show');
}