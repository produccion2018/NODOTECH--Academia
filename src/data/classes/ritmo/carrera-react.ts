import type { ClassRhythms } from "../complete";

const rhythms: ClassRhythms = {
  "Pensar en componentes": {
    uses: [
      ["Un carro en el taller", "Motor, ruedas y puertas: cada parte se cambia por separado."],
      ["Una caja de colores", "Cada lápiz hace una cosa y juntos hacen el dibujo."],
      ["Un árbol genealógico", "Los componentes también tienen padres e hijos."],
    ],
    think: [
      [
        "Un componente muestra productos, los filtra y además cobra. ¿Qué harías?",
        "Dividirlo en tres. Si para describirlo necesitas decir «y además», tiene más de un trabajo.",
      ],
      [
        "¿Por qué conviene empezar con datos fijos y sin botones?",
        "Porque separa dos problemas. Primero compruebas que se vea bien; después le das movimiento.",
      ],
    ],
  },
  Hooks: {
    uses: [
      ["Un cajón secreto", "`useRef` guarda algo sin avisarle a la pantalla."],
      ["El altavoz de un edificio", "Todos oyen el aviso sin pasarlo de puerta en puerta."],
      ["Una receta de la casa", "Un hook propio guarda pasos que repites en varios lugares."],
    ],
    think: [
      [
        "¿Por qué React se queja de este código?",
        "Porque el hook está dentro de un `if`. Deben llamarse siempre, en el mismo orden y arriba del componente.",
        'if (conSesion) {\n  const [nombre, setNombre] = useState("");\n}',
      ],
      [
        "Quieres poner el cursor en un campo al abrir la página. ¿Qué hook usas?",
        "`useRef`, para señalar el campo, y un efecto que llame a `focus()` cuando ya exista.",
      ],
    ],
  },
  "Arquitectura de componentes": {
    uses: [
      ["Una cocina de restaurante", "Quien cocina no cobra y quien cobra no cocina."],
      ["El control del televisor", "Vive en la sala, donde todos lo alcanzan."],
      ["Una copia vieja", "Lo que trajiste del servidor puede haber cambiado allá."],
    ],
    think: [
      [
        "Solo un componente usa cierto dato. ¿Lo subes hasta la raíz?",
        "No. Déjalo donde se usa. Súbelo solo cuando otro componente lo necesite de verdad.",
      ],
      [
        "¿Es lo mismo el texto de un buscador que la lista de pedidos del servidor?",
        "No. El primero es de tu pantalla. La lista es una copia: hay que pedirla, refrescarla y saber si falló.",
      ],
    ],
  },
};

export default rhythms;
