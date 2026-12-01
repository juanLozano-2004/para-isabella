// Cada sorpresa necesita:
//   fecha:   "AAAA-MM-DD"  (el día en que se desbloquea)
//   tipo:    carta | rasca | memoria | constelacion | palabra | atrapa | burbujas
//   titulo:  lo que verá arriba del juego
//   mensaje: el mensaje que aparece al ganar (una sola línea, sin saltos)
//   extra:   opciones especiales de cada juego (ver ejemplos)

const sorpresasPrincipales = [
  {
    fecha: '2026-10-26',
    tipo: 'carta',
    titulo: 'Una carta para empezar la semana',
    mensaje: 'Buenos días, mi amor. Quería que sepas que desde el inicio de la semana que te amo con todo mi corazón y que haría lo que fuera por ti.',
    extra: { firma: 'Con amor, tu novio 💌. Eres lo más importante para mí.' }
  },
  {
    fecha: '2026-10-27',
    tipo: 'rasca',
    titulo: 'Si quieres tu premio mi amor, debes desenterrarlo',
    mensaje: 'Este cupón es válido por una cita sorpresa planeada completamente por mí. Tú solo tienes que decir cuándo.',
    extra: { premio: '🎟️ Cupón: 1 cita sorpresa' }
  },
  {
    fecha: '2026-10-28',
    tipo: 'memoria',
    titulo: 'Encuentra las parejas mi amor para descubrir el mensaje secreto',
    mensaje: 'Igual que estas cartas, yo también encontré a mi pareja perfecta. Y fuiste tú, Isabella, en ese aeropuerto donde inicio nuestra bella historia, te amo muchisimo',
    extra: { emojis: ['💖', '🌹', '🌙', '🦋', '🍓', '✨'] }
  },
  {
    fecha: '2026-10-29',
    tipo: 'constelacion',
    titulo: 'Une las estrellas mi amor',
    mensaje: 'Si pudiera dibujar en el cielo, todas las estrellas formarían tu nombre. Eres mi lugar favorito del universo.',
    extra: { estrellas: 12 }
  },
  {
    fecha: '2026-10-30',
    tipo: 'palabra',
    titulo: 'Ordena la palabra secreta',
    mensaje: 'Eso eres para mí: mi PRINCESA. Hoy es viernes y solo quiero recordarte lo especial que eres.',
    extra: { palabra: 'PRINCESA', pista: 'Así te veo siempre 👑' }
  },
  {
    fecha: '2026-10-31',
    tipo: 'atrapa',
    titulo: 'Atrapa todos mis corazones, aunque no sean el real porque ya eres dueña de el desde que nos conocimos mi amor',
    mensaje: 'Aunque la verdad no tenías que atraparlos, Mi corazones ya es tuyo desde hace mucho, porque te lo ganaste y porque lomereces, lo cuidas y lo amas, te adoro mi cielo',
    extra: { meta: 30 }
  },
  {
    fecha: '2026-11-01',
    tipo: 'burbujas',
    titulo: 'Revienta las burbujas',
    mensaje: 'Gracias por cada domingo, cada risa y cada abrazo, cada día te amo más de lo que las palabras alcanzan a decir, ya el decir te amo, te adoro o que me encantas se queda corto, porque eres lo mejor que me ha pasado en la vida y lo mejor que me pasaráy hasta el día que encuentre la palabra que diga lo que siento, te lo demostraré',
    extra: { palabras: ['Tu','Isabella','haces','que','mi','vida','sea','muchisimo','mejor',',te','adoro','con','todo','mi','ser,','eres', 'mi', 'persona', 'favorita', 'en', 'todo', 'el', 'mundo'] }
  },
  {
    fecha: '2026-11-02',
    tipo: 'carta',
    titulo: 'Una carta para cerrar la semana e iniciarla con un gran festivo',
    mensaje: 'Mi amor, quiero que sepas que cada día a tu lado es un regalo, gracias por ser mi compañera, mi amiga y mi amor eterno y la bendición más grande que me ha dado la vida, te amo con todo mi corazón y siempre lo haré.',
    extra: { firma: 'Con todo mi amor, tu novio 💌. SIEMPRE tuyo.' }
  },
  {
    fecha: '2026-11-03',
    tipo: 'rasca',
    titulo: 'Descubre un pedazo de nuestra historia mi amor',
    mensaje: 'Desde el primer día que nos conocimos, supe que había algo especial entre nosotros. Cada momento contigo es un tesoro que guardo en mi corazón. Gracias por ser mi compañera de vida y por hacerme sentir amado cada día.',
    extra: { premio: '🎟️ Una vida juntos ❤️' }
  },
  {
    fecha: '2026-11-04',
    tipo: 'memoria',
    titulo: 'Debes de jugar mi amor para desbloquear el mnensaje secreto que te tengo preparado',
    mensaje: 'Gracias por dedicar un tiempo de tu vida a mi vida, gracias por cada momento que hemos compartido, gracias por ser mi compañera, mi amiga y mi amor eterno. Te amo con todo mi corazón y siempre lo haré.',
    extra: { emojis: ['💖', '🌹', '🌙', '🦋', '🍓', '✨'] }
  },
  {
    fecha: '2026-11-05',
    tipo: 'constelacion',
    titulo: 'Ve paso a paso mi amor y une las estrellas para descubrir el mensaje secreto que te tengo preparado',
    mensaje: 'Ni todas las estrellas del cielo podrían igualar la luz que traes a mi vida. Eres mi guía y mi inspiración, y cada día contigo es un regalo que atesoro profundamente.',
    extra: { estrellas: 20 }
  },
  {
    fecha: '2026-11-06',
    tipo: 'palabra',
    titulo: 'Descubre mi amor la palabra secreta que te tengo preparada',
    mensaje: 'Esta palabra representa algo con lo que inicio nuestra relación y que siempre me recuerda a ti: aunque no me lo aceptaras mi amor jeje.',
    extra: { palabra: 'SANDWICH', pista: 'Lo primero que te ofreci mi amor' }
  },
  {
    fecha: '2026-11-07',
    tipo: 'atrapa',
    titulo: 'Atrapa todos mis corazones, aunque no sean el real porque ya eres dueña de el desde que nos conocimos mi amor',
    mensaje: 'Gracias por darle sentido a mi vida, por hacerme sentir amado y por ser mi compañera en cada paso del camino. Eres mi todo, Isabella, y te amo más de lo que las palabras pueden expresar.',
    extra: { meta: 15 }
  },
  {
    fecha: '2026-11-08',
    tipo: 'burbujas',
    titulo: 'Revienta las burbujas',
    mensaje: 'Isabella, gracias por brindarme cada dia mas amor, apoyio, alegria, felicidad, y por ser la mejor novia del mundo, te amo con todo mi corazon y siempre lo hare, eres lo mejor que me ha pasado en la vida y lo mejor que me pasara, te adoro mi cielo',
    extra: { palabras: ['Eres',"la","mujer", 'que', 'mi', 'vida', 'necesitaba', 'te', 'amo', 'con', 'todo', 'mi', 'ser', 'y', 'agradezco', 'que', 'me', 'dejaras', 'entrar', 'en', 'tu', 'vida', 'te', 'amo'] }
  },
  {
    fecha: '2026-11-09',
    tipo: 'carta',
    titulo: 'Una carta para iniciar la semnana mi amor',
    mensaje: 'Isa, jamas olvides la mujer tan maravillosa que eres, te amo con todo mi corazon y siempre lo hare, eres lo mejor que me ha pasado en la vida y lo mejor que me pasara, te adoro mi cielo',
    extra: { firma: 'Eres la mejor mi vida, te adoro.' }
  },
  {
    fecha: '2026-11-10',
    tipo: 'rasca',
    titulo: 'Necesitas descubrir tu premio mi amor, asi que rasca y descubre lo que te tengo preparado',
    mensaje: 'Este cupón es válido por una noche de juegos y diversión juntos, donde tú eliges la actividad y yo me encargo de todo lo demás. ¡Será una noche inolvidable!',
    extra: { premio: '🎟️ Cupón: Noche de juegos juntos' }
  },
  {
    fecha: '2026-11-11',
    tipo: 'memoria',
    titulo: 'Debes descubrir el mensaje secreto mi amor, asi que juega y desbloquealo',
    mensaje: 'Igual que estas cartas, yo también encontré a mi pareja perfecta. Y fuiste tú, Isabella, en ese aeropuerto donde inicio nuestra bella historia, te amo muchisimo',
    extra: { emojis: ['🐶', '👀', '💫', '🦋', '🍓', '✨','💩','😅','😍'] }
  },
  {
    fecha: '2026-11-12',
    tipo: 'constelacion',
    titulo: 'Une las estrellas que muestran la luz que le das a mi vida.',
    mensaje: 'Cada vez que mires al cielo, recuerda que hay una constelación que lleva tu nombre, porque eres la luz que ilumina mi vida y la razón de mi felicidad.',
    extra: { estrellas: 20}
  },
  {
    fecha: '2026-11-13',
    tipo: 'palabra',
    titulo: 'Para el mensaje encontrar, la palabra secreta debes ordenar',
    mensaje: 'Eres la mejor mi vida, te adoro.',
    extra: { palabra: 'FIONA', pista: 'Alguien que te ama y te espera mucho' }
  },
  {
    fecha: '2026-11-14',
    tipo: 'atrapa todo mi amor',
    titulo: 'turno de ser veloz mi vida',
    mensaje: 'cada dia mi corazon late mas rapido por ti, eres lo mejor que me ha pasado en la vida y lo mejor que me pasara, te adoro mi cielo',
    extra: { meta: 18 }
  },
  {
    fecha: '2026-11-15',
    tipo: 'burbujas',
    titulo: 'Como papel burbuja mi amor, revienta las burbujas y descubre el mensaje secreto que te tengo preparado',
    mensaje: 'Eres el amor de mi vida, mi compañera y mi mejor amiga. Gracias por cada momento compartido y por hacer que cada día sea especial. Te amo con todo mi corazón y siempre lo haré.',
    extra: { palabras: ['Te','adoro','con','todo','mi','ser,','gracias','por','iluminar',',mi','vida','y','darme','un','amor,','tan', 'bello', 'como', 'lo', 'das', 'tu,', 'te', 'adoro'] }
  },
  {
    fecha: '2026-11-16',
    tipo: 'carta',
    titulo: 'Una carta para empezar esta nueva semana juntos mi amor',
    mensaje: 'Mi amor, una semana más a tu lado y una semana más en la que me enamoro de ti como el primer día. Gracias por tu paciencia, por tu ternura y por esa sonrisa que me arregla cualquier día. Que esta semana sea tan bonita como tú.',
    extra: { firma: 'Con todo mi amor, tu novio 💌. Hoy y siempre.' }
  },
  {
    fecha: '2026-11-17',
    tipo: 'rasca',
    titulo: 'Hay un premio escondido para ti mi vida, rasca y descúbrelo',
    mensaje: 'Este cupón es válido por un día de consentirte: tu comida favorita, una película que tú elijas y todos los abrazos y besos que quieras. Tú pones la fecha, yo me encargo del resto.',
    extra: { premio: '🎟️ Cupón: 1 día de consentirte' }
  },
  {
    fecha: '2026-11-18',
    tipo: 'memoria',
    titulo: 'Encuentra todas las parejas mi amor y descubre lo que mi corazón quiere decirte',
    mensaje: 'Puedo olvidar muchas cosas, pero nunca olvidaré cómo me miras, cómo te ríes y cómo me haces sentir en casa cuando estoy contigo. Eres mi recuerdo favorito y el que quiero seguir construyendo toda la vida.',
    extra: { emojis: ['💕', '🌷', '☀️', '🐻', '🍫', '💍', '🎀', '🌈'] }
  },
  {
    fecha: '2026-11-19',
    tipo: 'constelacion',
    titulo: 'Une las estrellas mi cielo y mira lo que el universo escribió para ti',
    mensaje: 'Dicen que las estrellas guían a quien se pierde, pero yo no necesito mirar al cielo: desde que te conocí, mi camino siempre lleva a ti. Te amo, Isabella, más que a todas las estrellas juntas.',
    extra: { estrellas: 16 }
  },
  {
    fecha: '2026-11-20',
    tipo: 'constelacion',
    titulo: 'Une las estrellas mi amor',
    mensaje: 'Las estrellas del cielo no se comparan con la luz que traes a mi vida. Eres mi guía, mi inspiración y la razón por la que sonrío cada día. Te amo más de lo que las palabras pueden expresar.',
    extra: { estrellas: 12 }
  },
  {
    fecha: '2026-11-21',
    tipo: 'palabra',
    titulo: 'Ordena la palabra secreta',
    mensaje: 'Es lo que eres para mi, mi futuro',
    extra: { palabra: 'ESPOSA', pista: 'Lo que pronto seremos mi vida' }
  },
  {
    fecha: '2026-11-22',
    tipo: 'atrapa todo mi amor',
    titulo: 'Cada corazon que atrapes es un pedacito de mi amor para ti, aunque no sean el real porque ya eres dueña de el desde que nos conocimos mi amor',
    mensaje: 'Cada corazon que atrapes es un pedacito de mi amor para ti, aunque no sean el real porque ya eres dueña de el desde que nos conocimos mi amor, te adoro mi cielo',
    extra: { meta: 22 }
  },
  {
    fecha: '2026-11-23',
    tipo: 'burbujas',
    titulo: 'Revienta las burbujas',
    mensaje: 'Este papelito de burbuja es para ti, mi amor. Cada burbuja que revientes es un recordatorio de lo mucho que te amo y de lo feliz que me haces cada día. Gracias por ser mi compañera, mi amiga y mi amor eterno.',
    extra: { palabras: ['Tu','Isabella','haces','que','mi','vida','sea','muchisimo','mejor',',te','adoro','con','todo','mi','ser,','eres', 'mi', 'persona', 'favorita', 'en', 'todo', 'el', 'mundo'] }
  },
  {
    fecha: '2026-11-24',
    tipo: 'carta',
    titulo: 'Para que veas cuanto te amo mi vida, una carta para ti',
    mensaje: 'Te extraño mucho, mi amor. Cada día sin ti se siente incompleto, y no puedo esperar para abrazarte de nuevo. Eres mi todo, Isabella, y te amo más de lo que las palabras pueden expresar.',
    extra: { firma: 'Con todo el amor del mundo, tu novio 💌. SIEMPRE tuyo.' }
  },
  {
    fecha: '2026-11-25',
    tipo: 'rasca',
    titulo: 'Hay un premio escondido para ti mi vida, debes deseentrarlo y descubrirlo',
    mensaje: 'Esto es para ti, mi amor. Una vida de consentirte, donde tú eliges la comida, la película y todo lo que quieras hacer. Solo dime cuándo y yo me encargo de que sea un día inolvidable.',
    extra: { premio: '🎟️ Cupón: 1 vida juntos como esposos' }
  },
  {
    fecha: '2026-11-26',
    tipo: 'memoria',
    titulo: 'Como nosotros, debes encontrar todas las parejas para descubrir el mensaje secreto que te tengo preparado.',
    mensaje: 'Te amo con todo mi ser, Isabella. Cada momento contigo es un tesoro que guardo en mi corazón. Gracias por ser mi compañera, mi amiga y mi amor eterno. Eres mi todo y siempre lo serás.',
    extra: { emojis: ['💕', '🌷', '☀️', '🐻', '🍫', '💍', '🎀', '🌈'] }
  },
  {
    fecha: '2026-11-27',
    tipo: 'maraton',
    titulo: 'Nuestra maratón de videos',
    mensaje: 'Esta maratón guarda tres pedacitos de nosotros. Gracias por cada recuerdo, cada risa y cada momento juntos. Eres mi amor, mi historia favorita y mi hogar.',
    extra: {
      videos: [
        { titulo: 'Nuestro primer recuerdo', src: '/videos/video-1.mp4' },
        { titulo: 'Todas las aventuras contigo', src: '/videos/video-2.mp4' },
        { titulo: 'Mi mensaje final para ti', src: '/videos/video-3.mp4' }
      ]
    }
  },
  {
    fecha: '2026-11-28',
    tipo: 'rasca',
    titulo: 'Hay una sorpresa escondida para ti mi amor',
    mensaje: 'Has llegado a otro pedacito de nuestro camino, gracias por acompañarme con tu cariño, tu paciencia y esa sonrisa que hace especiales incluso los días más simples, te amo con todo mi ser, y agradezco que seas la persona que eres, te amo muchisimo',
    extra: { premio: '🎟️ Cupón: 1 abrazo largo sin soltarme' }
  },
  {
    fecha: '2026-11-29',
    tipo: 'memoria',
    titulo: 'Encuentra las parejas y descubre lo que mi corazón guarda',
    mensaje: 'Igual que estas parejas, todo en nosotros encaja de una forma hermosa. Me encanta nuestra historia y quiero seguir encontrando nuevos recuerdos a tu lado.',
    extra: { emojis: ['💖', '🌹', '🌙', '🦋', '🍓', '✨', '💍', '🏡'] }
  },
  {
    fecha: '2026-11-30',
    tipo: 'constelacion',
    titulo: 'Une las estrellas y lee lo que el cielo quiere decirte',
    mensaje: 'El cielo tiene muchas estrellas, pero ninguna brilla más que tus ojos para mí. Gracias por ser mi tranquilidad, mi alegría y el amor que quiero cuidar siempre.',
    extra: { estrellas: 18 }
  },
  {
    fecha: '2026-12-01',
    tipo: 'carta',
    titulo: 'Una carta para comenzar diciembre contigo',
    mensaje: 'Mi amor, diciembre llegó y yo solo quiero vivirlo a tu lado. Que este mes esté lleno de abrazos, risas, sueños cumplidos y momentos que podamos guardar para siempre en el corazón.',
    extra: { firma: 'Con todo mi amor, tu novio 💌. Feliz mes de diciembre, mi Isabella.' }
  },
  {
    fecha: '2026-12-02',
    tipo: 'rasca',
    titulo: 'Una sorpresa escondida para ti',
    mensaje: 'Mi amor, este cupón celebra a la mujer que hace que incluso los días más normales se conviertan en recuerdos especiales.',
    extra: { premio: '🎟️ Cupón: 1 helado juntos y una larga charla' }
  },
  {
    fecha: '2026-12-03',
    tipo: 'memoria',
    titulo: 'Encuentra las parejas de diciembre',
    mensaje: 'Así como encuentras cada pareja, yo quiero seguir encontrando mil formas nuevas de elegirte, cuidarte y hacerte sonreír todos los días.',
    extra: { emojis: ['🎄', '❄️', '🎁', '🕯️', '❤️', '✨', '☕', '🧸'] }
  },
  {
    fecha: '2026-12-04',
    tipo: 'constelacion',
    titulo: 'Conecta las estrellas de esta noche',
    mensaje: 'Tu sonrisa ilumina mis días como la estrella más brillante ilumina el cielo. Gracias por existir, Isabella.',
    extra: { estrellas: 14 }
  },
  {
    fecha: '2026-12-05',
    tipo: 'palabra',
    titulo: 'Descubre la palabra que escribe mi corazón',
    mensaje: 'Mi princesa, esa palabra te describe mejor que cualquier otra. Eres mi alegría, mi paz y el amor que quiero cuidar siempre.',
    extra: { palabra: 'AMOR', pista: 'Lo que siento por ti cada segundo' }
  },
  {
    fecha: '2026-12-06',
    tipo: 'atrapa',
    titulo: 'Atrapa un pedacito de mi amor',
    mensaje: 'Cada corazón representa una razón por la que te amo. Ya eres dueña de todos, pero espero que atrapar estos te saque una sonrisa.',
    extra: { meta: 20 }
  },
  {
    fecha: '2026-12-07',
    tipo: 'burbujas',
    titulo: 'Revienta las burbujas navideñas',
    mensaje: 'Gracias por convertir mi vida en un lugar donde quiero quedarme. Eres mi hogar, mi paz y mi persona favorita.',
    extra: { palabras: ['Mi','vida','contigo','es','mi','aventura','favorita','y','mi','hogar','más','bonito','te','amo','Isabella'] }
  },
  {
    fecha: '2026-12-08',
    tipo: 'carta',
    titulo: 'Una carta de mitad de semana',
    mensaje: 'Mi amor, quiero que recuerdes que siempre puedes apoyarte en mí. Estoy orgulloso de ti, te admiro y quiero caminar a tu lado en cada sueño.',
    extra: { firma: 'Siempre contigo, tu novio que te ama infinitamente 💌' }
  },
  {
    fecha: '2026-12-09',
    tipo: 'rasca',
    titulo: 'Desentierra tu próximo premio',
    mensaje: 'Este premio está reservado especialmente para la persona más bonita que conozco: tú, mi Isabella.',
    extra: { premio: '🎟️ Cupón: 1 noche de película abrazados' }
  },
  {
    fecha: '2026-12-10',
    tipo: 'memoria',
    titulo: 'Encuentra cada recuerdo especial',
    mensaje: 'Mi corazón tiene guardado cada instante contigo como si fuera oro. Los simples, los grandes y también los que aún estamos por vivir.',
    extra: { emojis: ['💖', '🏡', '🎄', '☕', '🌙', '🍫', '💕', '✨'] }
  },
  {
    fecha: '2026-12-11',
    tipo: 'constelacion',
    titulo: 'Une las estrellas que hablan de nosotros',
    mensaje: 'Aunque los caminos cambien y pasen los años, yo quiero seguir eligiéndote una y otra vez. Tú eres mi destino favorito.',
    extra: { estrellas: 16 }
  },
  {
    fecha: '2026-12-12',
    tipo: 'palabra',
    titulo: 'Ordena algo que siempre seremos',
    mensaje: 'Eso somos: un equipo. Mi amor, contigo todo se siente más fácil, más bonito y mucho más verdadero.',
    extra: { palabra: 'EQUIPO', pista: 'Juntos podemos con todo' }
  },
  {
    fecha: '2026-12-13',
    tipo: 'atrapa',
    titulo: 'Atrapa todos mis corazones',
    mensaje: 'No importa cuántos corazones atrapes, uno ya te pertenece desde hace mucho: el mío.',
    extra: { meta: 24 }
  },
  {
    fecha: '2026-12-14',
    tipo: 'burbujas',
    titulo: 'Rompe las burbujas y descubre cuánto vales',
    mensaje: 'Vales cada esfuerzo, cada sonrisa y cada sueño que podamos compartir. Gracias por hacerme sentir tan amado.',
    extra: { palabras: ['Para','mí','eres','única','preciosa','y','perfecta','tal','como','eres','te','amo','mi','cielo'] }
  },
  {
    fecha: '2026-12-15',
    tipo: 'carta',
    titulo: 'Una carta para recordarte quién eres',
    mensaje: 'Isabella, jamás olvides lo fuerte, inteligente y maravillosa que eres. Estoy orgulloso de cada paso que das y de la mujer que eres.',
    extra: { firma: 'Tu mayor admirador, hoy y siempre 💌' }
  },
  {
    fecha: '2026-12-16',
    tipo: 'rasca',
    titulo: 'Hay algo dulce esperando por ti',
    mensaje: 'Porque mereces consentirte y sentirte especial, no solo hoy, sino en cada día de nuestras vidas.',
    extra: { premio: '🎟️ Cupón: 1 cita dulce y sin apuros' }
  },
  {
    fecha: '2026-12-17',
    tipo: 'memoria',
    titulo: 'Encuentra las parejas de nuestros sueños',
    mensaje: 'Mi sueño favorito es verte feliz. Todo lo que construyamos, hagámoslo juntos, con paciencia, confianza y mucho amor.',
    extra: { emojis: ['💍', '🌍', '🏡', '🌈', '🥰', '✨', '🎶', '💗'] }
  },
  {
    fecha: '2026-12-18',
    tipo: 'constelacion',
    titulo: 'Dibuja nuestro universo',
    mensaje: 'Si pudiera regalarte un universo, estaría lleno de paz para ti, aventuras para nosotros y estrellas que nos recuerden que podemos cumplirlo todo juntos.',
    extra: { estrellas: 18 }
  },
  {
    fecha: '2026-12-19',
    tipo: 'palabra',
    titulo: 'Ordena la palabra de nuestros abrazos',
    mensaje: 'Tus abrazos tienen esa magia que hace que todo esté bien. Gracias por ser mi lugar seguro.',
    extra: { palabra: 'HOGAR', pista: 'Donde quiero estar contigo' }
  },
  {
    fecha: '2026-12-20',
    tipo: 'atrapa',
    titulo: 'Atrapa los abrazos que te debo',
    mensaje: 'Te debo muchos abrazos, besos y risas. Cada corazón atrapado representa uno que guardo para ti.',
    extra: { meta: 26 }
  },
  {
    fecha: '2026-12-21',
    tipo: 'burbujas',
    titulo: 'Revienta las burbujas del invierno',
    mensaje: 'Incluso en los días fríos, tú eres mi calorcito. Mi amor, gracias por llenarme de vida.',
    extra: { palabras: ['Tu','amor','es','mi','abrigo','mi','calma','y','mi','motivo','para','sonreír','cada','día'] }
  },
  {
    fecha: '2026-12-22',
    tipo: 'carta',
    titulo: 'Nuestra próxima Navidad',
    mensaje: 'Cada Navidad contigo se vuelve más especial. Mi mayor deseo es seguir construyendo tradiciones y recuerdos a tu lado.',
    extra: { firma: 'Tu amor, que desea pasar contigo cada Navidad 🎄' }
  },
  {
    fecha: '2026-12-23',
    tipo: 'rasca',
    titulo: 'Una sorpresa antes de Navidad',
    mensaje: 'Esta sorpresa es un recordatorio: tú eres el regalo más hermoso que la vida me pudo dar.',
    extra: { premio: '🎟️ Cupón: 1 paseo navideño contigo' }
  },
  {
    fecha: '2026-12-24',
    tipo: 'memoria',
    titulo: 'Encuentra las parejas navideñas',
    mensaje: 'Mi Navidad no necesita regalos perfectos. Solo necesita tu mano, tu risa y ese amor que hace que todo valga la pena.',
    extra: { emojis: ['🎄', '🎁', '⭐', '❄️', '🔔', '🧑‍🎄', '❤️', '🕯️'] }
  },
  {
    fecha: '2026-12-25',
    tipo: 'constelacion',
    titulo: 'La estrella más brillante eres tú',
    mensaje: 'Hoy celebro tu existencia y todo lo que traes a mi vida. Feliz Navidad, mi amor. Eres mi mejor regalo.',
    extra: { estrellas: 25 }
  },
  {
    fecha: '2026-12-26',
    tipo: 'palabra',
    titulo: 'Descubre lo que quiero contigo',
    mensaje: 'Todo lo bonito que venga lo quiero vivir a tu lado. Nuestra historia apenas comienza.',
    extra: { palabra: 'SIEMPRE', pista: 'Por cuánto tiempo quiero estar contigo' }
  },
  {
    fecha: '2026-12-27',
    tipo: 'atrapa',
    titulo: 'Atrapa otro pedazo de nuestro amor',
    mensaje: 'Que cada corazón atrapado sea una promesa de cuidarte, respetarte y seguir construyendo esta hermosa historia contigo.',
    extra: { meta: 28 }
  },
  {
    fecha: '2026-12-28',
    tipo: 'burbujas',
    titulo: 'Revienta las burbujas de gratitud',
    mensaje: 'Gracias por quedarte, por confiar en mí y por darme una historia que quiero contar por siempre.',
    extra: { palabras: ['Gracias','por','ser','mi','amor','mi','apoyo','mi','mejor','amistad','y','mi','motivo','favorito'] }
  },
  {
    fecha: '2026-12-29',
    tipo: 'carta',
    titulo: 'Una carta para cerrar el año',
    mensaje: 'Este año fue especial porque te tuve en él. Gracias por los momentos, las enseñanzas y las razones para sonreír. El próximo año quiero vivirlo contigo.',
    extra: { firma: 'Con esperanza y mucho amor, tu novio 💌' }
  },
  {
    fecha: '2026-12-30',
    tipo: 'rasca',
    titulo: 'Tu premio de cierre de año',
    mensaje: 'Por cada sonrisa compartida y por todas las que aún nos faltan. Tú eres la mejor parte de mi año.',
    extra: { premio: '🎟️ Cupón: 1 abrazo de año nuevo' }
  },
  {
    fecha: '2026-12-31',
    tipo: 'maraton',
    titulo: 'La última sorpresa del año',
    mensaje: 'Mi amor, este fue otro mes increíble a tu lado y quiero que el año nuevo nos encuentre juntos, soñando, riendo y creando recuerdos. Te amo con todo mi corazón.',
    extra: {
      videos: [
        { titulo: 'Los mejores momentos de diciembre', src: '/videos/video-1.mp4' },
        { titulo: 'Todos los sueños que quiero contigo', src: '/videos/video-2.mp4' },
        { titulo: 'Mi amor para el año nuevo', src: '/videos/video-3.mp4' }
      ]
    }
  }
] 

const sorpresasExtrasDiciembre = [
  { fecha: '2026-12-01', tipo: 'rasca', titulo: 'Un segundo regalo para diciembre', mensaje: 'Mi amor, que el primer día del mes te encuentre feliz, abrazada a tus sueños y rodeada de mucho amor.', extra: { premio: '🎟️ Cupón: 1 abrazo extra de invierno' } },
  { fecha: '2026-12-02', tipo: 'memoria', titulo: 'Dos recuerdos que hablan de nosotros', mensaje: 'Cada recuerdo contigo se vuelve parte de mí. Gracias por llenar mis días de momentos que quiero repetir toda la vida.', extra: { emojis: ['💖', '🌹', '✨', '🦋', '☕', '🍓'] } },
  { fecha: '2026-12-03', tipo: 'carta', titulo: 'Una cartita de buenas noches', mensaje: 'Antes de dormir, recuerda que eres mi pensamiento favorito y que mi amor por ti descansa, crece y se fortalece cada día.', extra: { firma: 'Buenas noches, mi princesa 💌' } },
  { fecha: '2026-12-04', tipo: 'rasca', titulo: 'Descubre otro detalle mío', mensaje: 'Este detalle no tiene precio, porque fue pensado con todo el amor que siento por ti, Isabella.', extra: { premio: '🎟️ Cupón: 1 canción dedicada especialmente' } },
  { fecha: '2026-12-05', tipo: 'burbujas', titulo: 'Burbujas llenas de cariño', mensaje: 'Cada palabra bonita que siento por ti es poca comparada con todo lo que realmente significas para mí.', extra: { palabras: ['Eres','mi','alegría','mi','tranquilidad','mi','amor','y','mi','persona','favorita'] } },
  { fecha: '2026-12-06', tipo: 'constelacion', titulo: 'Otra constelación solo para ti', mensaje: 'Si el cielo pudiera guardar secretos, uno diría que te amo más de lo que las estrellas pueden contar.', extra: { estrellas: 12 } },
  { fecha: '2026-12-07', tipo: 'palabra', titulo: 'Ordena lo que somos', mensaje: 'Esto no se trata solo de amor; somos apoyo, confianza, equipo y una historia que quiero cuidar siempre.', extra: { palabra: 'NOSOTROS', pista: 'La historia más bonita que escribimos juntos' } },
  { fecha: '2026-12-08', tipo: 'carta', titulo: 'Te estoy admirando siempre', mensaje: 'Cada esfuerzo suyo merece ser celebrado. Yo estoy orgulloso de ti, de tus metas y de la manera tan valiente en que sigues adelante.', extra: { firma: 'Siempre tu admirador y tu apoyo 💌' } },
  { fecha: '2026-12-09', tipo: 'atrapa', titulo: 'Atrapa otra razón para sonreír', mensaje: 'Sonreír contigo es una de mis partes favoritas del día. Espero que esta sorpresa te haga llegar una sonrisa a la cara.', extra: { meta: 16 } },
  { fecha: '2026-12-10', tipo: 'rasca', titulo: 'Un premio que guarda un abrazo', mensaje: 'Hoy y siempre quiero ser quien celebre tus días buenos y acompañe los difíciles con mucho amor.', extra: { premio: '🎟️ Cupón: 1 abrazo largo y sin prisa' } },
  { fecha: '2026-12-11', tipo: 'memoria', titulo: 'Encuentra nuestra próxima aventura', mensaje: 'Tenemos muchos lugares por conocer, sueños por cumplir y recuerdos por crear. Mi aventura favorita será vivirlos contigo.', extra: { emojis: ['🌍', '✈️', '🏕️', '📸', '🎡', '🌅'] } },
  { fecha: '2026-12-12', tipo: 'burbujas', titulo: 'Burbujas que dicen te amo', mensaje: 'Aunque las palabras no alcancen, quiero que las sientas en cada abrazo, beso y silencio cómodo a tu lado.', extra: { palabras: ['Te','amo','más','de','lo','que','puede','decir','una','simple','palabra'] } },
  { fecha: '2026-12-13', tipo: 'carta', titulo: 'Carta por tu luz', mensaje: 'Mi Isabella, tu luz cambia mis días. Gracias por aparecer en mi vida con esa sonrisa y ese corazón tan hermoso.', extra: { firma: 'Tu novio, iluminado por tu amor 💌' } },
  { fecha: '2026-12-14', tipo: 'palabra', titulo: 'Encuentra nuestra dirección', mensaje: 'No importa dónde estemos si vamos juntos. Mi dirección más bonita siempre termina contigo.', extra: { palabra: 'JUNTOS', pista: 'Así quiero llegar a cada meta' } },
  { fecha: '2026-12-15', tipo: 'rasca', titulo: 'Otro regalo reservado para ti', mensaje: 'No importa cuántos premios existan, tú sigues siendo mi sorpresa favorita todos los días.', extra: { premio: '🎟️ Cupón: 1 desayuno para consentirte' } },
  { fecha: '2026-12-16', tipo: 'constelacion', titulo: 'Una estrella por cada deseo', mensaje: 'En esta constelación hay deseos por tu felicidad, salud, sueños cumplidos y una vida llena de amor a mi lado.', extra: { estrellas: 15 } },
  { fecha: '2026-12-17', tipo: 'atrapa', titulo: 'Atrapa todos los abrazos pendientes', mensaje: 'Cada corazón atrapado es una promesa de un abrazo que te debo, listo para darte cuando quieras.', extra: { meta: 18 } },
  { fecha: '2026-12-18', tipo: 'memoria', titulo: 'Encuentra las parejas de nuestro futuro', mensaje: 'Construir una vida contigo es una ilusión que quiero convertir en realidad, paso a paso y con mucho amor.', extra: { emojis: ['💍', '🏡', '🌈', '🐾', '🥰', '🌟'] } },
  { fecha: '2026-12-19', tipo: 'carta', titulo: 'Un recordatorio pequeño pero eterno', mensaje: 'Mi amor por ti no depende de la suerte ni del momento. Es una decisión diaria que quiero seguir tomando siempre.', extra: { firma: 'Hoy, mañana y siempre: tuyo 💌' } },
  { fecha: '2026-12-20', tipo: 'burbujas', titulo: 'Explota las razones por las que te amo', mensaje: 'Tu ternura, paciencia, alegría, fuerza y manera de mirar hacen que amarte sea la parte más natural de mi vida.', extra: { palabras: ['Te','amo','por','quien','eres','y','por','como','me','haces','sentir'] } },
  { fecha: '2026-12-21', tipo: 'rasca', titulo: 'Una cita escondida', mensaje: 'La mejor cita siempre tiene tu sonrisa. Este cupón es una excusa para hacerte pasar un día bonito.', extra: { premio: '🎟️ Cupón: 1 cita solo para nosotros' } },
  { fecha: '2026-12-22', tipo: 'palabra', titulo: 'Descubre mi promesa', mensaje: 'Mi promesa es cuidarte, respetarte y seguir eligiéndote incluso en los días más simples.', extra: { palabra: 'CUIDARTE', pista: 'Lo que mi corazón quiere hacer contigo' } },
  { fecha: '2026-12-23', tipo: 'constelacion', titulo: 'Una constelación navideña', mensaje: 'Deseo que esta Navidad te abrace de la misma manera que yo quisiera hacerlo ahora mismo.', extra: { estrellas: 20 } },
  { fecha: '2026-12-24', tipo: 'carta', titulo: 'Tu carta especial de Nochebuena', mensaje: 'Si pudiera pedir un deseo esta Navidad, pediría más momentos contigo y una vida llena de nuestra sonrisa compartida.', extra: { firma: 'Feliz Nochebuena, mi amor 💌' } },
  { fecha: '2026-12-25', tipo: 'rasca', titulo: 'El mejor regalo eres tú', mensaje: 'Después de todo, estar contigo es el regalo que hace especiales todos los demás regalos.', extra: { premio: '🎟️ Cupón: 1 abrazo navideño interminable' } },
  { fecha: '2026-12-26', tipo: 'memoria', titulo: 'Encuentra los colores de nuestra historia', mensaje: 'Nuestra historia tiene alegría, sueños, aprendizajes y mucho amor. La quiero seguir pintando contigo.', extra: { emojis: ['❤️', '🌈', '🎨', '✨', '🌹', '💫'] } },
  { fecha: '2026-12-27', tipo: 'burbujas', titulo: 'Burbujas de gratitud', mensaje: 'Gracias por darme confianza, paz y la oportunidad de conocerte más profundamente cada día.', extra: { palabras: ['Gracias','por','cada','momento','cada','abrazo','y','cada','te','amo'] } },
  { fecha: '2026-12-28', tipo: 'palabra', titulo: 'Ordena nuestro destino', mensaje: 'Si me preguntan por mi destino, responderé sin dudar que quiero que tenga tu nombre escrito.', extra: { palabra: 'FUTURO', pista: 'Lo que quiero construir a tu lado' } },
  { fecha: '2026-12-29', tipo: 'atrapa', titulo: 'Atrapa nuestros deseos cumplidos', mensaje: 'Que este juego sea una manera divertida de recordar que todos nuestros sueños valen la pena si los perseguimos juntos.', extra: { meta: 22 } },
  { fecha: '2026-12-30', tipo: 'memoria', titulo: 'Las parejas de un año contigo', mensaje: 'Este año tuvo una parte inmensa de felicidad que lleva tu nombre. Gracias por haber sido parte de cada instante.', extra: { emojis: ['🥂', '🎉', '🎆', '💖', '🌟', '🫶'] } },
  { fecha: '2026-12-31', tipo: 'carta', titulo: 'La carta de despedida del año', mensaje: 'Gracias por este año, por tu amor y por ser mi razón de sonreír. Que el próximo nos encuentre juntos, felices y soñando más alto.', extra: { firma: 'Por todo lo que viene: te amo, Isabella 💌' } }
]

export const sorpresas = [...sorpresasPrincipales, ...sorpresasExtrasDiciembre]