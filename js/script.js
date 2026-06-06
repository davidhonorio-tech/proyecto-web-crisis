/* =========================================================
   script.js — Simulador de Crisis · Programación Web I
   Lógica: DOM, cálculos, validaciones, alertas de estado
   ========================================================= */

/* ===================================================
   GESTIÓN DE TABS / ESCENARIOS
   =================================================== */

/**
 * Muestra el panel del escenario seleccionado y
 * actualiza el botón activo en la barra de tabs.
 * @param {string} escenario - ID del escenario a mostrar
 */
function cambiarEscenario(escenario) {
  /* Ocultar todos los paneles */
  var paneles = document.getElementsByClassName('form-panel');
  var i = 0;
  while (i < paneles.length) {
    paneles[i].classList.remove('active-panel');
    i = i + 1;
  }

  /* Quitar clase active de todos los botones */
  var botones = document.getElementsByClassName('tab-btn');
  var j = 0;
  while (j < botones.length) {
    botones[j].classList.remove('active');
    j = j + 1;
  }

  /* Mostrar el panel correcto */
  var panel = document.getElementById('form-' + escenario);
  if (panel != null) {
    panel.classList.add('active-panel');
  }

  /* Marcar el botón correcto como activo */
  var k = 0;
  while (k < botones.length) {
    if (botones[k].getAttribute('onclick') == "cambiarEscenario('" + escenario + "')") {
      botones[k].classList.add('active');
    }
    k = k + 1;
  }

  /* Limpiar resultados anteriores */
  limpiarResultados();
}

/* ===================================================
   UTILIDAD: LIMPIAR RESULTADOS
   =================================================== */
function limpiarResultados() {
  var contenedor = document.getElementById('resultado-container');
  contenedor.innerHTML = '<p class="resultado-placeholder">Los resultados del simulador aparecerán aquí después de calcular.</p>';
}

/* ===================================================
   UTILIDAD: MOSTRAR RESULTADOS EN PANTALLA
   Recibe un array de tarjetas y un objeto de alerta
   =================================================== */
function mostrarResultados(tarjetas, alerta, tablaHTML) {
  var contenedor = document.getElementById('resultado-container');
  var html = '';

  /* Tarjetas de métricas */
  html = html + '<div class="res-cards">';
  var i = 0;
  while (i < tarjetas.length) {
    html = html + '<div class="res-card">';
    html = html + '<h4>' + tarjetas[i].titulo + '</h4>';
    html = html + '<div class="res-valor">' + tarjetas[i].valor + '</div>';
    if (tarjetas[i].nota != '') {
      html = html + '<div class="res-nota">' + tarjetas[i].nota + '</div>';
    }
    html = html + '</div>';
    i = i + 1;
  }
  html = html + '</div>';

  /* Tabla opcional */
  if (tablaHTML != '') {
    html = html + tablaHTML;
  }

  /* Alerta de estado */
  html = html + '<div class="res-alerta ' + alerta.clase + '">';
  html = html + alerta.icono + ' ' + alerta.mensaje;
  html = html + '</div>';

  contenedor.innerHTML = html;

  /* Scroll suave hacia resultados */
  document.getElementById('resultados').scrollIntoView({ behavior: 'smooth' });
}

/* ===================================================
   VALIDACIÓN: verifica que un campo no esté vacío
   y sea un número positivo
   =================================================== */
function esValido(valor) {
  if (valor == '' || valor == null) {
    return false;
  }
  var num = parseFloat(valor);
  if (isNaN(num) == true) {
    return false;
  }
  if (num < 0) {
    return false;
  }
  return true;
}

/* ===================================================
   ESCENARIO A: CARBURANTES
   =================================================== */
function calcularCarburantes() {
  var reserva = document.getElementById('c-reserva').value;
  var consumo = document.getElementById('c-consumo').value;
  var reabastecimiento = document.getElementById('c-reabastecimiento').value;
  var critico = document.getElementById('c-critico').value;

  /* Validación */
  if (esValido(reserva) == false || esValido(consumo) == false ||
      esValido(reabastecimiento) == false || esValido(critico) == false) {
    alert('⚠ Por favor completa todos los campos con valores numéricos positivos.');
    return;
  }

  var r = parseFloat(reserva);
  var c = parseFloat(consumo);
  var reb = parseFloat(reabastecimiento);
  var crit = parseFloat(critico);

  /* Neto diario: cuánto baja la reserva cada día */
  var netoDiario = c - reb;

  var tarjetas = [];
  var alerta = {};
  var tablaHTML = '';

  /* Si el reabastecimiento cubre o supera el consumo, nunca llega a nivel crítico */
  if (netoDiario <= 0) {
    tarjetas.push({ titulo: 'Neto diario', valor: netoDiario + ' L', nota: 'Reabastecimiento ≥ Consumo' });
    tarjetas.push({ titulo: 'Reserva actual', valor: r.toLocaleString() + ' L', nota: '' });
    tarjetas.push({ titulo: 'Nivel crítico', valor: crit.toLocaleString() + ' L', nota: '' });
    alerta = {
      clase: 'alerta-normal',
      icono: '✅',
      mensaje: 'La reserva NO alcanzará el nivel crítico. El reabastecimiento cubre el consumo diario.'
    };
  } else {
    /* Días hasta alcanzar el nivel crítico: (reserva - critico) / netoDiario */
    var diasCritico = (r - crit) / netoDiario;
    diasCritico = Math.floor(diasCritico);

    /* Días hasta agotarse totalmente */
    var diasAgota = r / netoDiario;
    diasAgota = Math.floor(diasAgota);

    /* Simular tabla de evolución (máx 10 días) */
    var limite = diasCritico + 3;
    if (limite > 20) { limite = 20; }
    tablaHTML = '<table class="res-tabla"><thead><tr>';
    tablaHTML = tablaHTML + '<th>Día</th><th>Reserva (L)</th><th>Estado</th>';
    tablaHTML = tablaHTML + '</tr></thead><tbody>';

    var reservaActual = r;
    var dia = 1;
    while (dia <= limite) {
      reservaActual = reservaActual + reb - c;
      var estado = 'Normal';
      var estiloFila = '';
      if (reservaActual <= crit) {
        estado = '⚠ Nivel crítico';
        estiloFila = 'style="color:#f5a8a8;"';
      }
      if (reservaActual <= 0) {
        estado = '🚨 Agotado';
        estiloFila = 'style="color:#e74c3c; font-weight:700;"';
        reservaActual = 0;
      }
      tablaHTML = tablaHTML + '<tr ' + estiloFila + '>';
      tablaHTML = tablaHTML + '<td>' + dia + '</td>';
      tablaHTML = tablaHTML + '<td>' + Math.max(0, Math.round(reservaActual)).toLocaleString() + '</td>';
      tablaHTML = tablaHTML + '<td>' + estado + '</td>';
      tablaHTML = tablaHTML + '</tr>';
      dia = dia + 1;
    }
    tablaHTML = tablaHTML + '</tbody></table>';

    tarjetas.push({ titulo: 'Días hasta nivel crítico', valor: diasCritico + ' días', nota: 'Con consumo de ' + c + ' L/día' });
    tarjetas.push({ titulo: 'Neto diario consumido', valor: netoDiario + ' L/día', nota: 'Consumo – Reabastecimiento' });
    tarjetas.push({ titulo: 'Días hasta agotarse', valor: diasAgota + ' días', nota: 'Si no hay reabastecimiento extra' });

    if (diasCritico <= 3) {
      alerta = {
        clase: 'alerta-critica',
        icono: '🚨',
        mensaje: '¡ESTADO CRÍTICO! La reserva llegará al nivel mínimo en solo ' + diasCritico + ' días. Se requiere reabastecimiento urgente.'
      };
    } else if (diasCritico <= 7) {
      alerta = {
        clase: 'alerta-warning',
        icono: '⚠',
        mensaje: 'ALERTA: La reserva llegará al nivel crítico en ' + diasCritico + ' días. Planificar reabastecimiento pronto.'
      };
    } else {
      alerta = {
        clase: 'alerta-normal',
        icono: '✅',
        mensaje: 'Situación controlada. La reserva durará ' + diasCritico + ' días antes de llegar al nivel crítico.'
      };
    }
  }

  mostrarResultados(tarjetas, alerta, tablaHTML);
}

/* ===================================================
   ESCENARIO B: ALIMENTOS
   =================================================== */
function calcularAlimentos() {
  var filas = document.getElementById('lista-productos').getElementsByClassName('producto-fila');
  var semanas = document.getElementById('a-semanas').value;

  if (esValido(semanas) == false) {
    alert('⚠ Ingresa el número de semanas del mes.');
    return;
  }

  var sem = parseFloat(semanas);
  var hayDatos = false;

  var totalAnteriorMes = 0;
  var totalActualMes = 0;
  var tablaHTML = '<table class="res-tabla"><thead><tr>';
  tablaHTML = tablaHTML + '<th>Producto</th><th>Precio Ant.</th><th>Precio Act.</th>';
  tablaHTML = tablaHTML + '<th>% Aumento</th><th>Gasto Ant. (mes)</th><th>Gasto Act. (mes)</th><th>Diferencia</th>';
  tablaHTML = tablaHTML + '</tr></thead><tbody>';

  var i = 0;
  while (i < filas.length) {
    var nombre = filas[i].getElementsByClassName('p-nombre')[0].value;
    var anterior = filas[i].getElementsByClassName('p-anterior')[0].value;
    var actual = filas[i].getElementsByClassName('p-actual')[0].value;
    var cantidad = filas[i].getElementsByClassName('p-cantidad')[0].value;

    /* Saltar fila si está incompleta */
    if (nombre == '' || esValido(anterior) == false || esValido(actual) == false || esValido(cantidad) == false) {
      i = i + 1;
      continue;
    }

    hayDatos = true;
    var pAnt = parseFloat(anterior);
    var pAct = parseFloat(actual);
    var cant = parseFloat(cantidad);

    var porcentaje = ((pAct - pAnt) / pAnt) * 100;
    porcentaje = Math.round(porcentaje * 10) / 10;

    var gastoAntSem = pAnt * cant;
    var gastoActSem = pAct * cant;
    var gastoAntMes = gastoAntSem * sem;
    var gastoActMes = gastoActSem * sem;
    var diferencia = gastoActMes - gastoAntMes;

    totalAnteriorMes = totalAnteriorMes + gastoAntMes;
    totalActualMes = totalActualMes + gastoActMes;

    var colorFila = '';
    if (porcentaje > 30) {
      colorFila = 'style="color:#f5a8a8;"';
    } else if (porcentaje > 15) {
      colorFila = 'style="color:#f0c040;"';
    }

    tablaHTML = tablaHTML + '<tr ' + colorFila + '>';
    tablaHTML = tablaHTML + '<td>' + nombre + '</td>';
    tablaHTML = tablaHTML + '<td>' + pAnt.toFixed(2) + ' Bs</td>';
    tablaHTML = tablaHTML + '<td>' + pAct.toFixed(2) + ' Bs</td>';
    tablaHTML = tablaHTML + '<td>' + porcentaje + '%</td>';
    tablaHTML = tablaHTML + '<td>' + gastoAntMes.toFixed(2) + ' Bs</td>';
    tablaHTML = tablaHTML + '<td>' + gastoActMes.toFixed(2) + ' Bs</td>';
    tablaHTML = tablaHTML + '<td>+' + diferencia.toFixed(2) + ' Bs</td>';
    tablaHTML = tablaHTML + '</tr>';

    i = i + 1;
  }

  if (hayDatos == false) {
    alert('⚠ Completa al menos un producto con todos sus datos.');
    return;
  }

  tablaHTML = tablaHTML + '</tbody></table>';

  var diferenciaTotalMes = totalActualMes - totalAnteriorMes;
  var porcentajeTotalAumento = ((totalActualMes - totalAnteriorMes) / totalAnteriorMes) * 100;
  porcentajeTotalAumento = Math.round(porcentajeTotalAumento * 10) / 10;

  var tarjetas = [];
  tarjetas.push({ titulo: 'Gasto mensual anterior', valor: totalAnteriorMes.toFixed(2) + ' Bs', nota: '' });
  tarjetas.push({ titulo: 'Gasto mensual actual', valor: totalActualMes.toFixed(2) + ' Bs', nota: '' });
  tarjetas.push({ titulo: 'Gasto adicional/mes', valor: '+' + diferenciaTotalMes.toFixed(2) + ' Bs', nota: 'Aumento del ' + porcentajeTotalAumento + '%' });

  var alerta = {};
  if (porcentajeTotalAumento > 30) {
    alerta = { clase: 'alerta-critica', icono: '🚨', mensaje: '¡IMPACTO CRÍTICO! El gasto en alimentos aumentó un ' + porcentajeTotalAumento + '%. La familia necesita ajustar su presupuesto urgentemente.' };
  } else if (porcentajeTotalAumento > 15) {
    alerta = { clase: 'alerta-warning', icono: '⚠', mensaje: 'ALERTA: El gasto en alimentos subió un ' + porcentajeTotalAumento + '%. Se recomienda revisar el presupuesto familiar.' };
  } else {
    alerta = { clase: 'alerta-normal', icono: '✅', mensaje: 'Aumento moderado del ' + porcentajeTotalAumento + '%. El impacto es manejable por ahora.' };
  }

  mostrarResultados(tarjetas, alerta, tablaHTML);
}

/* ===================================================
   ESCENARIO C: TRANSPORTE
   =================================================== */
function calcularTransporte() {
  var normal = document.getElementById('t-normal').value;
  var desvio = document.getElementById('t-desvio').value;
  var costo = document.getElementById('t-costo').value;
  var viajes = document.getElementById('t-viajes').value;

  if (esValido(normal) == false || esValido(desvio) == false ||
      esValido(costo) == false || esValido(viajes) == false) {
    alert('⚠ Completa todos los campos con valores numéricos positivos.');
    return;
  }

  var distNormal = parseFloat(normal);
  var distDesvio = parseFloat(desvio);
  var costKm = parseFloat(costo);
  var numViajes = parseFloat(viajes);

  var costoNormalViaje = distNormal * costKm;
  var costoDesvioViaje = distDesvio * costKm;
  var costoAdicionalViaje = costoDesvioViaje - costoNormalViaje;

  var costoNormalSemana = costoNormalViaje * numViajes;
  var costoDesvioSemana = costoDesvioViaje * numViajes;
  var costoAdicionalSemana = costoAdicionalViaje * numViajes;
  var costoAdicionalMes = costoAdicionalSemana * 4;

  var tarjetas = [];
  tarjetas.push({ titulo: 'Costo normal/semana', valor: costoNormalSemana.toFixed(2) + ' Bs', nota: distNormal + ' km × ' + numViajes + ' viajes' });
  tarjetas.push({ titulo: 'Costo con desvío/semana', valor: costoDesvioSemana.toFixed(2) + ' Bs', nota: distDesvio + ' km × ' + numViajes + ' viajes' });
  tarjetas.push({ titulo: 'Extra semanal', valor: '+' + costoAdicionalSemana.toFixed(2) + ' Bs', nota: '+' + costoAdicionalMes.toFixed(2) + ' Bs al mes' });

  var porcentajeAumento = ((costoDesvioSemana - costoNormalSemana) / costoNormalSemana) * 100;
  porcentajeAumento = Math.round(porcentajeAumento * 10) / 10;

  var alerta = {};
  if (porcentajeAumento > 50) {
    alerta = { clase: 'alerta-critica', icono: '🚨', mensaje: '¡IMPACTO CRÍTICO! El desvío incrementa el costo de transporte un ' + porcentajeAumento + '%. Gasto adicional mensual: ' + costoAdicionalMes.toFixed(2) + ' Bs.' };
  } else if (porcentajeAumento > 20) {
    alerta = { clase: 'alerta-warning', icono: '⚠', mensaje: 'ALERTA: El desvío eleva el costo un ' + porcentajeAumento + '%. Gasto adicional mensual estimado: ' + costoAdicionalMes.toFixed(2) + ' Bs.' };
  } else {
    alerta = { clase: 'alerta-normal', icono: '✅', mensaje: 'Impacto moderado del ' + porcentajeAumento + '% sobre el costo de transporte.' };
  }

  mostrarResultados(tarjetas, alerta, '');
}

/* ===================================================
   ESCENARIO D: PRESUPUESTO FAMILIAR
   =================================================== */
function calcularPresupuesto() {
  var presupuesto = document.getElementById('pr-presupuesto').value;

  if (esValido(presupuesto) == false) {
    alert('⚠ Ingresa un presupuesto disponible válido.');
    return;
  }

  var pres = parseFloat(presupuesto);
  var filas = document.getElementById('lista-compras').getElementsByClassName('producto-fila');
  var totalCompra = 0;
  var hayDatos = false;

  var tablaHTML = '<table class="res-tabla"><thead><tr>';
  tablaHTML = tablaHTML + '<th>Producto</th><th>Precio unit.</th><th>Cantidad</th><th>Subtotal</th>';
  tablaHTML = tablaHTML + '</tr></thead><tbody>';

  var i = 0;
  while (i < filas.length) {
    var nombre = filas[i].getElementsByClassName('pr-nombre')[0].value;
    var precio = filas[i].getElementsByClassName('pr-precio')[0].value;
    var cantidad = filas[i].getElementsByClassName('pr-cantidad')[0].value;

    if (nombre == '' || esValido(precio) == false || esValido(cantidad) == false) {
      i = i + 1;
      continue;
    }

    hayDatos = true;
    var p = parseFloat(precio);
    var q = parseFloat(cantidad);
    var subtotal = p * q;
    totalCompra = totalCompra + subtotal;

    tablaHTML = tablaHTML + '<tr>';
    tablaHTML = tablaHTML + '<td>' + nombre + '</td>';
    tablaHTML = tablaHTML + '<td>' + p.toFixed(2) + ' Bs</td>';
    tablaHTML = tablaHTML + '<td>' + q + '</td>';
    tablaHTML = tablaHTML + '<td>' + subtotal.toFixed(2) + ' Bs</td>';
    tablaHTML = tablaHTML + '</tr>';
    i = i + 1;
  }

  if (hayDatos == false) {
    alert('⚠ Agrega al menos un producto con todos sus datos.');
    return;
  }

  tablaHTML = tablaHTML + '</tbody></table>';

  var saldo = pres - totalCompra;
  var porcentajeGasto = (totalCompra / pres) * 100;
  porcentajeGasto = Math.round(porcentajeGasto * 10) / 10;

  var nivelGasto = 'Bajo';
  if (porcentajeGasto > 100) {
    nivelGasto = 'Déficit';
  } else if (porcentajeGasto > 80) {
    nivelGasto = 'Alto';
  } else if (porcentajeGasto > 50) {
    nivelGasto = 'Medio';
  }

  var tarjetas = [];
  tarjetas.push({ titulo: 'Total de la compra', valor: totalCompra.toFixed(2) + ' Bs', nota: '' });
  tarjetas.push({ titulo: 'Presupuesto disponible', valor: pres.toFixed(2) + ' Bs', nota: '' });

  if (saldo >= 0) {
    tarjetas.push({ titulo: 'Saldo restante', valor: saldo.toFixed(2) + ' Bs', nota: 'Nivel de gasto: ' + nivelGasto });
  } else {
    tarjetas.push({ titulo: 'Monto faltante', valor: Math.abs(saldo).toFixed(2) + ' Bs', nota: 'El presupuesto NO alcanza' });
  }

  var alerta = {};
  if (saldo < 0) {
    alerta = { clase: 'alerta-critica', icono: '🚨', mensaje: '¡DÉFICIT! El presupuesto no alcanza. Faltan ' + Math.abs(saldo).toFixed(2) + ' Bs para cubrir todos los productos (' + porcentajeGasto + '% del presupuesto).' };
  } else if (nivelGasto == 'Alto') {
    alerta = { clase: 'alerta-warning', icono: '⚠', mensaje: 'GASTO ALTO: Se usa el ' + porcentajeGasto + '% del presupuesto. Queda un saldo mínimo de ' + saldo.toFixed(2) + ' Bs.' };
  } else {
    alerta = { clase: 'alerta-normal', icono: '✅', mensaje: 'Gasto ' + nivelGasto.toLowerCase() + '. Se usa el ' + porcentajeGasto + '% del presupuesto. Saldo restante: ' + saldo.toFixed(2) + ' Bs.' };
  }

  mostrarResultados(tarjetas, alerta, tablaHTML);
}

/* ===================================================
   ESCENARIO E: RUMOR DE ESCASEZ
   =================================================== */
function calcularEscasez() {
  var demanda = document.getElementById('e-demanda').value;
  var porcentaje = document.getElementById('e-porcentaje').value;
  var stock = document.getElementById('e-stock').value;
  var familias = document.getElementById('e-familias').value;

  if (esValido(demanda) == false || esValido(porcentaje) == false ||
      esValido(stock) == false || esValido(familias) == false) {
    alert('⚠ Completa todos los campos con valores numéricos positivos.');
    return;
  }

  var d = parseFloat(demanda);
  var p = parseFloat(porcentaje);
  var s = parseFloat(stock);
  var f = parseFloat(familias);

  /* Fórmula: nueva demanda = demanda + (demanda × porcentaje/100) */
  var nuevaDemanda = d + (d * (p / 100));
  nuevaDemanda = Math.round(nuevaDemanda);

  var diferencia = nuevaDemanda - d;
  var stockRestante = s - nuevaDemanda;
  var porPorFamilia = nuevaDemanda / f;
  porPorFamilia = Math.round(porPorFamilia * 10) / 10;

  var tarjetas = [];
  tarjetas.push({ titulo: 'Demanda normal', valor: d + ' unid', nota: '' });
  tarjetas.push({ titulo: 'Nueva demanda (con rumor)', valor: nuevaDemanda + ' unid', nota: 'Aumento de ' + diferencia + ' unid (+' + p + '%)' });
  tarjetas.push({ titulo: 'Stock restante', valor: Math.max(0, stockRestante) + ' unid', nota: stockRestante < 0 ? 'DÉFICIT de ' + Math.abs(stockRestante) + ' unid' : 'Disponible tras la compra' });

  var alerta = {};
  if (stockRestante < 0) {
    alerta = { clase: 'alerta-critica', icono: '🚨', mensaje: '¡DESABASTECIMIENTO! La nueva demanda (' + nuevaDemanda + ' unid) SUPERA el stock disponible (' + s + ' unid). Déficit de ' + Math.abs(stockRestante) + ' unidades. El rumor generó una crisis real.' };
  } else if (stockRestante < (s * 0.15)) {
    alerta = { clase: 'alerta-warning', icono: '⚠', mensaje: 'ALERTA: El stock casi se agota. Solo quedan ' + stockRestante + ' unidades (' + Math.round((stockRestante / s) * 100) + '% del total original).' };
  } else {
    alerta = { clase: 'alerta-normal', icono: '✅', mensaje: 'El stock es suficiente para cubrir la demanda aumentada. Quedan ' + stockRestante + ' unidades disponibles.' };
  }

  mostrarResultados(tarjetas, alerta, '');
}

/* ===================================================
   ESCENARIO F: PODER ADQUISITIVO
   =================================================== */
function calcularAdquisitivo() {
  var ingreso = document.getElementById('ad-ingreso').value;
  var gastoAnt = document.getElementById('ad-gasto-ant').value;
  var gastoAct = document.getElementById('ad-gasto-act').value;

  if (esValido(ingreso) == false || esValido(gastoAnt) == false || esValido(gastoAct) == false) {
    alert('⚠ Completa todos los campos con valores numéricos positivos.');
    return;
  }

  var ing = parseFloat(ingreso);
  var gAnt = parseFloat(gastoAnt);
  var gAct = parseFloat(gastoAct);

  var aumentoGasto = gAct - gAnt;
  var porcentajePerdida = ((gAct - gAnt) / gAnt) * 100;
  porcentajePerdida = Math.round(porcentajePerdida * 10) / 10;

  var saldoAntes = ing - gAnt;
  var saldoDespues = ing - gAct;

  var nivelAfectacion = 'Leve';
  if (porcentajePerdida > 30) {
    nivelAfectacion = 'Severo';
  } else if (porcentajePerdida > 15) {
    nivelAfectacion = 'Moderado';
  }

  var tarjetas = [];
  tarjetas.push({ titulo: 'Saldo antes de la crisis', valor: saldoAntes.toFixed(2) + ' Bs', nota: 'Ingreso – Gasto anterior' });
  tarjetas.push({ titulo: 'Saldo después de la crisis', valor: saldoDespues.toFixed(2) + ' Bs', nota: 'Ingreso – Gasto actual' });
  tarjetas.push({ titulo: 'Pérdida del poder adquisitivo', valor: porcentajePerdida + '%', nota: 'Nivel: ' + nivelAfectacion });

  var alerta = {};
  if (saldoDespues < 0) {
    alerta = { clase: 'alerta-critica', icono: '🚨', mensaje: '¡SITUACIÓN CRÍTICA! El gasto actual supera el ingreso familiar. El déficit mensual es de ' + Math.abs(saldoDespues).toFixed(2) + ' Bs. Afectación: ' + nivelAfectacion + '.' };
  } else if (porcentajePerdida > 15) {
    alerta = { clase: 'alerta-warning', icono: '⚠', mensaje: 'ALERTA: La familia perdió el ' + porcentajePerdida + '% de su poder adquisitivo. El saldo disponible cayó de ' + saldoAntes.toFixed(2) + ' a ' + saldoDespues.toFixed(2) + ' Bs. Afectación: ' + nivelAfectacion + '.' };
  } else {
    alerta = { clase: 'alerta-normal', icono: '✅', mensaje: 'Impacto ' + nivelAfectacion.toLowerCase() + '. La pérdida del poder adquisitivo es del ' + porcentajePerdida + '%. Aún hay saldo positivo de ' + saldoDespues.toFixed(2) + ' Bs.' };
  }

  mostrarResultados(tarjetas, alerta, '');
}

/* ===================================================
   AGREGAR FILAS DINÁMICAS
   =================================================== */

/** Agrega una nueva fila de producto al escenario B */
function agregarProducto() {
  var lista = document.getElementById('lista-productos');
  var nuevaFila = document.createElement('div');
  nuevaFila.className = 'producto-fila';
  nuevaFila.innerHTML = '<div class="form-grid cuatro">' +
    '<div class="form-group"><label>Producto</label><input type="text" class="p-nombre" placeholder="Ej: Azúcar" /></div>' +
    '<div class="form-group"><label>Precio anterior (Bs)</label><input type="number" class="p-anterior" placeholder="Ej: 5" min="0" /></div>' +
    '<div class="form-group"><label>Precio actual (Bs)</label><input type="number" class="p-actual" placeholder="Ej: 7" min="0" /></div>' +
    '<div class="form-group"><label>Cantidad (unid/semana)</label><input type="number" class="p-cantidad" placeholder="Ej: 6" min="0" /></div>' +
    '</div>';
  lista.appendChild(nuevaFila);
}

/** Agrega una nueva fila de compra al escenario D */
function agregarCompra() {
  var lista = document.getElementById('lista-compras');
  var nuevaFila = document.createElement('div');
  nuevaFila.className = 'producto-fila';
  nuevaFila.innerHTML = '<div class="form-grid tres">' +
    '<div class="form-group"><label>Producto</label><input type="text" class="pr-nombre" placeholder="Ej: Leche" /></div>' +
    '<div class="form-group"><label>Precio unitario (Bs)</label><input type="number" class="pr-precio" placeholder="Ej: 8" min="0" /></div>' +
    '<div class="form-group"><label>Cantidad</label><input type="number" class="pr-cantidad" placeholder="Ej: 4" min="0" /></div>' +
    '</div>';
  lista.appendChild(nuevaFila);
}

/* ===================================================
   LIMPIAR FORMULARIOS
   =================================================== */
function limpiarFormulario(escenario) {
  if (escenario == 'carburantes') {
    document.getElementById('c-reserva').value = '';
    document.getElementById('c-consumo').value = '';
    document.getElementById('c-reabastecimiento').value = '';
    document.getElementById('c-critico').value = '';
  }

  if (escenario == 'alimentos') {
    var filas = document.getElementById('lista-productos').getElementsByClassName('producto-fila');
    var i = 0;
    while (i < filas.length) {
      filas[i].getElementsByClassName('p-nombre')[0].value = '';
      filas[i].getElementsByClassName('p-anterior')[0].value = '';
      filas[i].getElementsByClassName('p-actual')[0].value = '';
      filas[i].getElementsByClassName('p-cantidad')[0].value = '';
      i = i + 1;
    }
    document.getElementById('a-semanas').value = '4';
  }

  if (escenario == 'transporte') {
    document.getElementById('t-normal').value = '';
    document.getElementById('t-desvio').value = '';
    document.getElementById('t-costo').value = '';
    document.getElementById('t-viajes').value = '';
  }

  if (escenario == 'presupuesto') {
    document.getElementById('pr-presupuesto').value = '';
    var filasC = document.getElementById('lista-compras').getElementsByClassName('producto-fila');
    var j = 0;
    while (j < filasC.length) {
      filasC[j].getElementsByClassName('pr-nombre')[0].value = '';
      filasC[j].getElementsByClassName('pr-precio')[0].value = '';
      filasC[j].getElementsByClassName('pr-cantidad')[0].value = '';
      j = j + 1;
    }
  }

  if (escenario == 'escasez') {
    document.getElementById('e-demanda').value = '';
    document.getElementById('e-porcentaje').value = '';
    document.getElementById('e-stock').value = '';
    document.getElementById('e-familias').value = '';
  }

  if (escenario == 'adquisitivo') {
    document.getElementById('ad-ingreso').value = '';
    document.getElementById('ad-gasto-ant').value = '';
    document.getElementById('ad-gasto-act').value = '';
  }

  limpiarResultados();
}

/* ===================================================
   CARGAR CASOS DE ESTUDIO
   =================================================== */
function cargarCaso(numeroCaso) {

  if (numeroCaso == 1) {
    /* Caso 1: Carburantes */
    cambiarEscenario('carburantes');
    document.getElementById('c-reserva').value = '10000';
    document.getElementById('c-consumo').value = '1200';
    document.getElementById('c-reabastecimiento').value = '300';
    document.getElementById('c-critico').value = '2000';
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
  }

  if (numeroCaso == 2) {
    /* Caso 2: Alimentos */
    cambiarEscenario('alimentos');
    /* Limpiar y recargar filas */
    var lista = document.getElementById('lista-productos');
    lista.innerHTML = '';

    var productos = [
      { nombre: 'Arroz', ant: '8', act: '11', cant: '10' },
      { nombre: 'Papa', ant: '7', act: '10', cant: '8' },
      { nombre: 'Aceite', ant: '12', act: '18', cant: '4' }
    ];

    var i = 0;
    while (i < productos.length) {
      var fila = document.createElement('div');
      fila.className = 'producto-fila';
      fila.innerHTML = '<div class="form-grid cuatro">' +
        '<div class="form-group"><label>Producto</label><input type="text" class="p-nombre" value="' + productos[i].nombre + '" /></div>' +
        '<div class="form-group"><label>Precio anterior (Bs)</label><input type="number" class="p-anterior" value="' + productos[i].ant + '" min="0" /></div>' +
        '<div class="form-group"><label>Precio actual (Bs)</label><input type="number" class="p-actual" value="' + productos[i].act + '" min="0" /></div>' +
        '<div class="form-group"><label>Cantidad (unid/semana)</label><input type="number" class="p-cantidad" value="' + productos[i].cant + '" min="0" /></div>' +
        '</div>';
      lista.appendChild(fila);
      i = i + 1;
    }
    document.getElementById('a-semanas').value = '4';
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
  }

  if (numeroCaso == 3) {
    /* Caso 3: Transporte */
    cambiarEscenario('transporte');
    document.getElementById('t-normal').value = '10';
    document.getElementById('t-desvio').value = '16';
    document.getElementById('t-costo').value = '2';
    document.getElementById('t-viajes').value = '5';
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
  }

  if (numeroCaso == 4) {
    /* Caso 4: Presupuesto familiar */
    cambiarEscenario('presupuesto');
    document.getElementById('pr-presupuesto').value = '500';
    var listaC = document.getElementById('lista-compras');
    listaC.innerHTML = '';
    var filaC = document.createElement('div');
    filaC.className = 'producto-fila';
    filaC.innerHTML = '<div class="form-grid tres">' +
      '<div class="form-group"><label>Producto</label><input type="text" class="pr-nombre" value="Compra total" /></div>' +
      '<div class="form-group"><label>Precio unitario (Bs)</label><input type="number" class="pr-precio" value="580" min="0" /></div>' +
      '<div class="form-group"><label>Cantidad</label><input type="number" class="pr-cantidad" value="1" min="0" /></div>' +
      '</div>';
    listaC.appendChild(filaC);
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
  }

  if (numeroCaso == 5) {
    /* Caso 5: Rumor de escasez */
    cambiarEscenario('escasez');
    document.getElementById('e-demanda').value = '100';
    document.getElementById('e-porcentaje').value = '40';
    document.getElementById('e-stock').value = '120';
    document.getElementById('e-familias').value = '50';
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
  }
}

/* ===================================================
   NAV: resaltar sección activa en scroll
   =================================================== */
window.onscroll = function() {
  var navbar = document.getElementById('navbar');
  if (window.scrollY > 450) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.5)';
  } else {
    navbar.style.boxShadow = 'none';
  }
};
