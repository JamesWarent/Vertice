// Configuración editable. Sustituye los datos de ejemplo cuando exista una fuente real.
const URL_CALIFICACION = "https://docs.google.com/forms/d/e/1FAIpQLSe-YZ6EPmlUYNKPPfFMZ9C_Gextl9qwwgId1gSoYs_t2JjzVQ/viewform?usp=header";
const VERTICE_DATA = {
  benefits: [
    {name:"INVESTIGA", icon:"search", description:"Descubre pistas, conecta evidencias y encuentra respuestas ocultas en historias originales."},
    {name:"DECIDE", icon:"branch", description:"Participa en decisiones colectivas que pueden cambiar el desarrollo y el desenlace de cada historia."},
    {name:"CONECTA", icon:"users", description:"Forma parte de comunidades, comparte teorías y compite con otros investigadores."}
  ],
  demo: {
    views:250000, users:18000, active:320, comments:12000, decisions:8400,
    rating:4.8, growth:28,
    dailyViews:[4200,5100,4800,6200,6800,7100,7400,7200,7900,8200,9300,10200,11200,10800,9900,9400,10100,10800,11500,11200,11000,11900,12300,12800,12200,13300,14100,13700,14900,16200],
    quotes:[
      {name:"Valentina R.",text:"Me encantó conectar las pistas y descubrir cómo nuestras decisiones cambiaban la historia."},
      {name:"Daniel M.",text:"Compartir teorías con otros investigadores hizo que cada episodio se sintiera diferente."},
      {name:"Lucía P.",text:"La tensión del último misterio me dejó pensando en todas las posibilidades."}
    ]
  },
  stories:[
    {title:"El caso del observatorio",category:"Misterio",genre:"Misterio e investigación",status:"EN VIVO",image:"observatorio.png",views:48200,duration:45,description:"Una señal inexplicable interrumpe la noche en un observatorio aislado. Sigue las pistas y descubre su origen."},
    {title:"La herencia oculta",category:"Intriga",genre:"Intriga y decisiones",status:"NUEVO",image:"herencia.png",views:23100,duration:38,description:"Una herencia inesperada revela secretos familiares. Decide en quién confiar antes de abrir la última carta."},
    {title:"Red de sombras",category:"Investigación",genre:"Investigación y suspenso",status:"POPULAR",image:"sombras.png",views:67400,duration:52,description:"Una red de mensajes cifrados conecta sucesos distantes. Investiga las conexiones y elige tu siguiente paso."},
    {title:"El último testigo",category:"Misterio",genre:"Misterio y finales múltiples",status:"DISPONIBLE",image:"testigo.png",views:15700,duration:41,description:"El único testigo desaparece antes de declarar. Reconstruye los hechos y descubre finales alternativos."}
  ],
  plans:[
    {name:"Gratuito",price:null,features:["Acceso a historias seleccionadas","Participación en decisiones colectivas","Acceso a la comunidad"]},
    {name:"Premium",price:null,features:["Acceso a todas las historias","Participación en eventos exclusivos","Contenido especial","Recompensas y logros"]}
  ],
  shareMessage:"Investiga, decide y descubre historias interactivas en VÉRTICE. ¡Vivamos la experiencia juntos!"
};
