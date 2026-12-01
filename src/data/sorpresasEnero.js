const sorpresasPrincipalesEnero = [
    {
    fecha: '2027-01-01',
    tipo: 'carta',
    titulo: 'Hola mi amor, para comenzar el año quiero decirte que eres la persona más importante en mi vida y que cada día a tu lado es un regalo. Que este nuevo año nos traiga aún más momentos felices juntos.',
    mensaje: 'Ya he pasado 365 dias a tu lado, hemos pasado por moemntos dificiles y momentos felices, pero siempre hemos estado juntos. Gracias por ser mi compañera, mi amiga y mi amor. Te amo con todo mi corazón y estoy emocionado por todo lo que nos espera en este nuevo año.',
    extra: { firma: 'Con todo el amor del mundo, la persona que te ama, tu novio 💌' }
    },
]

const sorpresasExtrasEnero = [
    { 
        fecha: '2027-01-01', 
        tipo: 'burbujas', 
        titulo: 'Burbujas de puro amor', 
        mensaje: 'Cada palabra bonita que siento por ti es poca comparada con todo lo que realmente significas para mí.', 
        extra: { palabras: ['Eres','mi','alegría','mi','tranquilidad','mi','amor','y','mi','persona','favorita'] } 
    },
]

export const sorpresasEnero = [
    ...sorpresasPrincipalesEnero,
    ...sorpresasExtrasEnero
]