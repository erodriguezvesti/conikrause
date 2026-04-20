# Quiz + Carta de Cumpleaños para Coni — Diseño

**Fecha:** 2026-04-20
**Autor:** Esteban Rodriguez
**Estado:** Aprobado (pendiente revisión del spec escrito)

## Contexto

Transformar el sitio blanco de Next.js 16 + React 19 + Tailwind 4 en un juego de 10 preguntas personales que termina revelando una carta de amor escrita por Esteban para el cumpleaños de su pareja Coni. Coni responde cada pregunta abiertamente; al finalizar, recibe una carta animada tipo sobre que se abre.

Todas las preguntas son abiertas y reflexivas (no hay "respuesta correcta"). La experiencia cierra con la carta como momento cumbre; opcionalmente, Coni puede revisar sus propias respuestas como mini-diario.

## Decisiones clave

| Tema | Decisión |
|------|----------|
| Dirección visual | Dulce y juguetón — paleta rosa pastel (#ff9aa8, #ff6b85, #ffeef2, #fff5f0), bordes redondeados, tipografía moderna + serif romántica |
| Formato de respuestas | Texto libre (textarea). Las respuestas se guardan y se muestran a Coni al final como recap opcional |
| Dispositivo | Mobile-first. Debe verse bien en iPhone primero, escritorio secundario |
| Revelación de la carta | Sobre rosado animado. Coni lo toca, la solapa se levanta, la carta emerge y se despliega |
| Secuencia final | Carta sola (respira). Botón discreto "Ver mis respuestas" revela el recap bajo la carta |
| Gate de entrada | Pregunta "lo mejor que hemos construido juntos" → respuesta "hijas". 5 intentos. Al 5to fallo se revela la respuesta con mensaje tierno y se deja pasar |
| Persistencia | localStorage (no backend). Si Coni refresca, retoma donde iba |
| Deployment | Manual por Esteban — el proyecto queda listo para correr en local (`yarn dev`) |

## Arquitectura

**Una sola página Next.js (`app/page.tsx`)** con una máquina de estados interna. No hay rutas múltiples — es una experiencia lineal con transiciones animadas entre etapas.

### Máquina de estados

```
gate → welcome → quiz(N) → transicion → carta → respuestas(opcional)
```

- **gate** — input de palabra secreta (5 intentos, fallback tras el 5to)
- **welcome** — saludo personalizado + microcopy con tono romántico-broma + CTA "Empezar"
- **quiz(N)** — 10 preguntas secuenciales. Cada una: título, hint/subtítulo, textarea, botón "Siguiente", barra de progreso (N/10)
- **transicion** — pausa de ~2s tras Q10 con microcopy "Preparando tu carta..." + dots animados
- **carta** — sobre rosado animado → apertura → carta desplegada
- **respuestas** — se monta bajo la carta cuando Coni presiona "Ver mis respuestas"

El stage actual y las respuestas viven en un hook `useGameState` que sincroniza con `localStorage` (clave `conikrause:quiz-state`).

## Estructura de archivos

```
app/
  page.tsx              Composición + máquina de estados
  layout.tsx            Fonts (Geist Sans + Fraunces), metadata
  globals.css           Paleta rosa, tokens de tema

app/quiz/
  data.ts               Preguntas, palabra secreta, carta, nombres
  types.ts              Tipos: Question, Answer, Stage
  useGameState.ts       Hook con máquina de estados + localStorage
  normalizeAnswer.ts    Helper: lowercase + sin acentos + trim

app/quiz/components/
  Gate.tsx              Pantalla de palabra secreta
  Welcome.tsx           Bienvenida con saludo
  QuestionCard.tsx      Una pregunta (título + hint + textarea + next)
  ProgressBar.tsx       N/10 en el top
  LetterReveal.tsx      Sobre animado + apertura
  Letter.tsx            Carta desplegada + botón "Ver mis respuestas"
  AnswersRecap.tsx      Lista de respuestas
  Stage.tsx             Wrapper con animación de entrada/salida entre etapas
```

**Por qué esta división:**
- `page.tsx` queda delgado: solo orquesta qué componente mostrar según el stage
- Cada componente tiene una sola responsabilidad, se entiende en aislamiento
- `data.ts` es el único archivo que Esteban tocará para editar contenido — no tiene que meterse al código de UI
- `useGameState` encapsula persistencia y progresión → componentes solo despachan acciones

## Stack y dependencias nuevas

- **framer-motion** — animaciones (sobre, transiciones, cascada de párrafos)
- **next/font/google** — para cargar Fraunces como segunda fuente (ya se usa Geist)
- Todo lo demás (Next 16, React 19, Tailwind 4, TypeScript) ya está instalado

## Modelo de datos (`app/quiz/data.ts`)

```ts
export const person = {
  name: "Coni",
  author: "Esteban",
  signature: "tu gugui",
};

export const gate = {
  hint: "lo mejor que hemos construido juntos",
  answers: ["hijas", "nuestras hijas", "las hijas", "mis hijas"],
  maxAttempts: 5,
};

export const welcome = {
  title: "Feliz cumpleaños, Coni",
  body: "Sabes que lo mejor que sé hacer son cosas digitales. Así que, con todo el amor que un developer puede poner en un teclado, te hice esto. 10 preguntas, y al final algo para ti.",
  cta: "Empezar",
};

export const questions: Question[] = [
  { id: 1,  title: "¿Dónde comenzó nuestra historia?",                                        hint: "El principio de todo." },
  { id: 2,  title: "¿Qué fue lo primero que pensé de ti?",                                   hint: "Quizás ya lo sepas…" },
  { id: 3,  title: "¿Cuál fue nuestra primera salida juntos?",                                hint: "Ese recuerdo que no se borra." },
  { id: 4,  title: "¿Quién dio el primer paso?",                                              hint: "Confiesa 😉" },
  { id: 5,  title: "¿Cuál ha sido uno de nuestros momentos más felices juntos?",             hint: "El que se te venga a la mente primero." },
  { id: 6,  title: "¿Qué es algo pequeño que siempre hacemos y nos hace felices?",           hint: "Los detalles íntimos." },
  { id: 7,  title: "¿En qué momento sentiste que esto era algo especial de verdad?",         hint: "Ese click." },
  { id: 8,  title: "¿Qué es lo que más amas de nuestra familia?",                            hint: "Tú, yo, y ellas." },
  { id: 9,  title: "¿Qué crees que nuestras hijas han traído a nuestras vidas?",             hint: "💛" },
  { id: 10, title: "Si tuvieras que describir nuestra historia en una frase, ¿cuál sería?", hint: "Tú, yo y nuestras hijas." },
];

export const letter = `[ACA VA CARTA]`;
```

## Normalización de la respuesta del gate

`normalizeAnswer(input)`:
1. `trim()` + `toLowerCase()`
2. Remover acentos con `.normalize("NFD").replace(/\p{Diacritic}/gu, "")`
3. Colapsar espacios múltiples a uno

Se compara contra cada variante en `gate.answers` (también normalizada). Match si alguna coincide.

## Persistencia (`useGameState`)

Estado guardado en `localStorage` bajo `conikrause:quiz-state`:

```ts
type PersistedState = {
  stage: Stage;
  currentQuestion: number;       // 1..10
  answers: Record<number, string>;
  gateAttempts: number;
  gateUnlocked: boolean;
};
```

- Se carga en el primer render (con `useEffect` para evitar problemas de hidratación con SSR)
- Se escribe en cada cambio relevante (answer submitted, stage advance, gate attempt)
- Botón opcional en la UI: "Reiniciar" (solo visible tras completar el flujo — por si Esteban quiere mostrárselo en demo)

## Animaciones

| Momento | Animación | Duración |
|---------|-----------|----------|
| Gate fallido | Shake horizontal + contador pulsa en rosa | ~400ms |
| Avance entre preguntas | Sale izquierda (fade), entra derecha (fade + slide 24px) | ~350ms |
| Stagger interno de cada pregunta | Título → hint → textarea | 80ms entre cada uno |
| Q10 → carta | Fade a fondo rosa + "Preparando tu carta..." + dots | ~2s |
| Sobre entrando | Slide up + bounce suave | ~600ms |
| Sobre idle | Pulse sutil (scale 1 ↔ 1.02) | loop 2s |
| Sobre al tocar | Solapa rota 180° en X, carta sale hacia arriba | ~900ms |
| Carta apareciendo | Párrafos en cascada (fade + translateY 8px) | 150ms entre cada uno |
| Recap apareciendo | Scroll + fade de cada respuesta (IntersectionObserver) | 200ms cada una |

Todo con framer-motion. Target: 60fps en iPhone SE 2020.

## Diseño visual

### Paleta

```css
--rose-50:  #fff5f0;   /* fondo más suave */
--rose-100: #ffeef2;   /* fondo principal */
--rose-200: #ffd4dc;   /* bordes suaves */
--rose-300: #ff9aa8;   /* acento secundario */
--rose-500: #ff6b85;   /* acento primario (botones, progreso) */
--rose-700: #b78890;   /* placeholder text */
--ink-900:  #2d1b2e;   /* texto principal */
--ink-500:  #8a7280;   /* texto secundario */
```

### Tipografía

- **Geist Sans** — UI (botones, labels, inputs, títulos de pregunta)
- **Fraunces** (nueva) — carta, títulos grandes emotivos. Peso variable, estilo romántico sin caer en cursi

### Layout

- Mobile-first: 100vw, max-width 480px en pantallas grandes, centrado
- Padding generoso (24px lateral), tipografía grande y legible
- Botón primario full-width en mobile, rounded-2xl, gradiente rosa
- Textarea: mínimo 4 filas, auto-expand, focus ring rosa suave

## Manejo de errores y edge cases

- **Coni no responde una pregunta y toca "Siguiente":** el botón queda deshabilitado hasta que haya al menos 1 carácter no-espacio. Microcopy suave: "Escribe algo, aunque sea corto 💗"
- **localStorage no disponible (Safari privado):** el juego funciona igual, solo no persiste. Silencioso, sin error visible
- **Coni abre el link de nuevo tras cerrarlo:** retoma automáticamente desde donde quedó (gate ya pasado si ya lo pasó, pregunta donde iba). Sin pregunta "¿retomar o reiniciar?" — fluido
- **Coni llega al 5to fallo del gate:** microcopy cálido ("Son nuestras hijas ❤️ — pasa, amor") + auto-avanza a welcome tras 2s

## Testing

Manual + sentido común para este proyecto:

1. Flujo feliz end-to-end en Chrome móvil (DevTools device mode) e iPhone real si hay acceso
2. Gate: probar variantes ("hijas", "Hijas", "HIJAS", "nuestras hijas", con y sin tildes, con espacios extra)
3. Persistencia: avanzar unas preguntas, cerrar tab, reabrir → debe retomar
4. Safari privado (sin localStorage): debe funcionar sin crashear
5. Acceso con orientación horizontal en móvil: layout no se rompe

No hay tests automatizados — el proyecto es un regalo de una sola vez, no vale la inversión.

## Fuera de alcance

- Backend / envío de respuestas a Esteban por email o similar (las respuestas viven solo en el navegador de Coni)
- Múltiples idiomas
- Sonido / música
- Analytics
- Modo oscuro (la paleta clara es parte del estilo "dulce de cumpleaños")
- Tests automatizados
- Deployment — Esteban lo hará manualmente

## Criterios de aceptación

- [ ] Coni entra al link, ve el gate con el hint
- [ ] Puede reintentar hasta 5 veces; tras el 5to la dejamos pasar
- [ ] Bienvenida muestra su nombre y la broma digital
- [ ] Las 10 preguntas se muestran en orden, con hint debajo de cada título
- [ ] Textarea auto-expande, botón "Siguiente" inactivo si está vacía
- [ ] Tras Q10, transición de ~2s con mensaje de preparación
- [ ] Aparece sobre rosado, Coni lo toca, se abre, aparece la carta
- [ ] Carta muestra el texto de `letter` (con `[ACA VA CARTA]` como placeholder)
- [ ] Carta está firmada con "Esteban (tu gugui)" o similar según decida Esteban al escribir
- [ ] Botón "Ver mis respuestas" revela el recap debajo
- [ ] Si Coni refresca: retoma donde iba
- [ ] Todo se ve bien en iPhone (375px) y tablet (768px)
- [ ] 60fps sin jank en las animaciones principales
