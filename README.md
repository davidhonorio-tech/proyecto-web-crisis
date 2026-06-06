# Simulador Web de Abastecimiento, Precios y Consumo Familiar en Contexto de Crisis

## Descripción del Proyecto

Aplicación web educativa e interactiva desarrollada como Desafío Final de **Programación Web I**.  
Simula matemáticamente cómo factores de crisis —escasez de carburantes, alza de precios, bloqueos y rumores de desabastecimiento— afectan directamente la economía familiar boliviana.

El enfoque es **puramente educativo y analítico**, sin posición política.

---

## Estructura de Carpetas

```
proyecto-web-crisis/
│
├── index.html          ← Página principal (HTML5 semántico)
├── css/
│   └── estilos.css     ← Todos los estilos (CSS3 externo, responsivo)
├── js/
│   └── script.js       ← Toda la lógica JavaScript (DOM, cálculos, validaciones)
├── img/
│   ├── bloqueos.webp
│   ├── precios.alimentos.jpg
│   ├── carburantes.avif
│   └── canasta.familiar.jpg
└── README.md
```

---

## Escenarios Implementados

| # | Escenario | Fórmula principal |
|---|-----------|-------------------|
| A | Abastecimiento de carburantes | Reserva final = Reserva inicial + Reabastecimiento − Consumo |
| B | Precios de alimentos | % aumento = (Precio actual − Precio anterior) / Precio anterior × 100 |
| C | Costo de transporte con desvío | Costo adicional = (Dist. desvío − Dist. normal) × Costo/km |
| D | Presupuesto familiar | Saldo = Presupuesto − Total compra |
| E | Rumor de escasez | Nueva demanda = Demanda normal × (1 + % aumento / 100) |
| F | Pérdida del poder adquisitivo | % pérdida = (Gasto actual − Gasto anterior) / Gasto anterior × 100 |

---

## Tecnologías Utilizadas

- **HTML5** semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **CSS3** externo con media queries responsivas (desktop, tablet, móvil)
- **JavaScript** nativo externo — manipulación DOM, validaciones, cálculos dinámicos

---

## Funcionalidades

- 6 simuladores matemáticos interactivos con formularios validados
- Resultados dinámicos con tarjetas, tablas y alertas de estado (verde/amarillo/rojo)
- 5 casos de estudio precargados con un clic
- Diseño responsivo para computadora, tablet y celular
- Botón de limpiar formulario en cada escenario

---

## Casos de Estudio Incluidos

1. **Carburantes:** Reserva 10,000 L | Consumo 1,200 L/día | Reabastecimiento 300 L/día | Crítico 2,000 L
2. **Alimentos:** Arroz, Papa y Aceite con precios anteriores y actuales en Bs
3. **Transporte:** 10 km normales vs 16 km con desvío, 2 Bs/km, 5 viajes/semana
4. **Presupuesto:** 500 Bs disponibles vs 580 Bs de compra (déficit de 80 Bs)
5. **Escasez:** Demanda 100 uds + 40% de rumor vs stock 120 uds

---

## Criterios de Evaluación Cubiertos

- ✅ HTML5 semántico completo
- ✅ CSS3 externo con paleta coherente y responsivo (media queries)
- ✅ JavaScript externo con DOM, validaciones y cálculos
- ✅ Formularios funcionales con validación
- ✅ Resultados visuales (tarjetas, tablas, alertas de color)
- ✅ Botón de limpiar formulario
- ✅ Sección de casos de estudio
- ✅ Secciones: Inicio, Contexto, Simulador, Resultados, Casos, Conclusiones, Créditos
- ✅ Código comentado y organizado en carpetas
- ✅ README.md incluido

---

## Créditos

**Estudiante:** David  
**Materia:** Programación Web I  
**Bolivia · 2026**
