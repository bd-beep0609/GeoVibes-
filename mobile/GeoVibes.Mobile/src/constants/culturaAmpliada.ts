export interface CulturaInfo {
  gastronomia: string;
  musica: string;
  patrimonio: string;
  datoCurioso: string;
}

export const CULTURA_AMPLIADA: Record<number, CulturaInfo> = {
  1: {
    gastronomia: "Gastronomía declarada Patrimonio Inmaterial de la Humanidad por la UNESCO, famosa por los tacos al pastor, el mole poblano, los tamales oaxaqueños, la cochinita pibil y el uso milenario del maíz, frijol, chile y cacao.",
    musica: "Riqueza sonora con el mariachi tradicional reconocido mundialmente, la música norteña, el son jarocho, la marimba chiapaneca y danzas folclóricas como el Jarabe Tapatío y la Danza de los Viejitos.",
    patrimonio: "Alberga maravillas como la ciudad maya de Chichén Itzá, las monumentales pirámides de Teotihuacán, Palenque, el centro histórico de la Ciudad de México y más de 35 sitios declarados Patrimonio Mundial por la UNESCO.",
    datoCurioso: "Su nombre oficial es Estados Unidos Mexicanos; fue la cuna de las grandes civilizaciones maya y azteca, y aportó al mundo el chocolate, el tomate, la vainilla y el aguacate."
  },
  2: {
    gastronomia: "Fusión multicultural con icónicos cortes de carne BBQ ahumada de Texas y Kansas, jambalaya y gumbo criollo de Nueva Orleans, tarta de manzana tradicional, hamburguesas gourmet y gastronomía de costa con langosta de Maine.",
    musica: "Cuna de los géneros más influyentes del siglo XX: el jazz de Nueva Orleans, el blues del Delta del Misisipi, el rock and roll, el hip-hop, el country de Nashville y la música soul.",
    patrimonio: "Hogar de la emblemática Estatua de la Libertad, el Gran Cañón del Colorado, el Parque Nacional Yellowstone con sus géiseres, el Monte Rushmore y el Independence Hall de Filadelfia.",
    datoCurioso: "Fundada con la Declaración de Independencia en 1776, está compuesta por 50 estados soberanos y alberga el cuarto sistema fluvial más extenso del planeta con el río Misisipi-Misuri."
  },
  3: {
    gastronomia: "Gastronomía distintiva con el poutine quebequense (papas con queso cuajado y salsa gravy), el jarabe de arce puro extraído de los bosques de Quebec, salmón silvestre del Pacífico, tourtière y postres Nanaimo bars.",
    musica: "Tradiciones musicales autóctonas inuit con el canto de garganta, música celta y folclórica de las provincias marítimas, y un legado mundial de rock, indie y pop de grandes compositores.",
    patrimonio: "Imponentes paisajes protegidos que incluyen el Parque Nacional Banff en las Rocosas, las Cataratas del Niágara, el Viejo Quebec amurallado y el Parque Nacional Gros Morne en Terranova.",
    datoCurioso: "Segundo país más extenso del mundo en superficie terrestre, posee más lagos naturales de agua dulce que todos los demás países del planeta combinados y dos idiomas oficiales: inglés y francés."
  },
  4: {
    gastronomia: "Cocina ancestral de origen maya caracterizada por caldos ceremoniales como el pepián de tres carnes, el kak'ik de pavo con especias silvestres, los tamales colorados, el jocón verde y los plátanos en mole.",
    musica: "La marimba es el instrumento y símbolo patrio por excelencia, ejecutada en ensambles tradicionales que acompañan danzas folclóricas ceremoniales como el Baile de los Moros y Cristianos y el Rabinal Achí.",
    patrimonio: "El imponente Parque Nacional Tikal con sus templos mayas sobre la selva tropical de Petén, la histórica ciudad colonial de Antigua Guatemala y el místico Lago de Atitlán rodeado de volcanes.",
    datoCurioso: "Considerada el corazón del mundo maya, su moneda nacional, el Quetzal, rinde homenaje al ave sagrada de plumaje esmeralda que simboliza la libertad suprema."
  },
  5: {
    gastronomia: "Sabor caribeño y centroamericano centrado en la emblemática baleada en tortilla de trigo con frijoles y mantequilla, sopa de caracol con leche de coco, pescado frito con tajadas de plátano verde y tamalitos de elote.",
    musica: "Ritmos enérgicos encabezados por el baile y tambores garífunas de la Punta (Patrimonio Cultural Inmaterial), acompañados de marimba y canciones folclóricas costeras.",
    patrimonio: "El impresionante Parque Arqueológico de Copán Ruinas, célebre por su Escalinata de los Jeroglíficos mayas, la Fortaleza de San Fernando de Omoa y la Reserva de la Biosfera de Río Plátano.",
    datoCurioso: "Alberga la segunda barrera de arrecifes de coral más grande del mundo en las Islas de la Bahía (Roatán y Utila), ofreciendo uno de los ecosistemas marinos más ricos del Caribe."
  },
  6: {
    gastronomia: "Gastronomía emblemática con las pupusas artesanales de maíz o arroz rellenas de queso, chicharrón, frijol y loroco con curtido y salsa de tomate, yuca frita con pescaditas, atol de elote y pasteles de carne.",
    musica: "Ritmos alegres de cumbia salvadoreña con orquestas históricas, chanchonas de cuerdas en el oriente del país, música de pito y tamboril y danzas autóctonas como Los Historiantes.",
    patrimonio: "Joya de Cerén (la Pompeya de América declarada Patrimonio de la Humanidad), el Parque Arqueológico Tazumal, el centro histórico de San Salvador y el Parque Nacional Los Volcanes.",
    datoCurioso: "Conocido como la Tierra de Volcanes y Surf City; su ave nacional es el vistoso Torogoz (Momoto cejiturquesa), símbolo de fidelidad conyugal que solo puede vivir en libertad."
  },
  7: {
    gastronomia: "Platos tradicionales elaborados a base de maíz blanco como el vigorón en hoja de plátano con chicharrón y ensalada criolla, el nacatamal dominical relleno de cerdo, el gallo pinto y la sopa de queso.",
    musica: "El Son Nica alegre y cadencioso creado con guitarras y marimba de arco, el Baile de Negras de Masaya y la obra teatral satírica colonial El Güegüense, Patrimonio de la UNESCO.",
    patrimonio: "La señorial ciudad colonial de Granada fundada en 1524, las Isletas del Lago Cocibolca, la imponente Catedral barroca de León y la majestuosa Isla volcánica de Ometepe.",
    datoCurioso: "Hogar del gigantesco Lago de Nicaragua o Cocibolca, el mayor lago de Centroamérica y el único en el mundo que alberga tiburones toro adaptados al agua dulce."
  },
  8: {
    gastronomia: "Alimentación fresca y balanceada con el tradicional gallo pinto condimentado con salsa Lizano, el casado con carne, arroz, frijoles y plátano maduro, la olla de carne y ceviche de corvina con platanitos.",
    musica: "Sonidos del calipso afrocaribeño de la provincia de Limón, música de cimarronas populares con mascaradas tradicionales y folclore guanacasteco con marimba y tambores.",
    patrimonio: "Parques nacionales de renombre mundial como Corcovado, Volcán Arenal, Manuel Antonio y las misteriosas esferas de piedra precolombinas del Valle del Diquís (Patrimonio de la Humanidad).",
    datoCurioso: "Pionero mundial en conservación que abolió constitucionalmente su ejército en 1948, protegiendo en más del 25% de su territorio cerca del 5% de la biodiversidad total del planeta bajo el lema ¡Pura Vida!"
  },
  9: {
    gastronomia: "Fusión hispana, indígena y afroantillana con el sancocho panameño de gallina de patio con ñame, arroz con mariscos, carimañolas de yuca con carne, ceviche en las costas y corvina al ajillo.",
    musica: "El tamborito folclórico acompañado de voces y tambores repicadores, la cumbia panameña y la música típica con acordeón, además de ser cuna de grandes leyendas internacionales de la salsa.",
    patrimonio: "El monumental Canal de Panamá como maravilla de la ingeniería moderna, el Casco Antiguo colonial de la Ciudad de Panamá y las fortificaciones del Caribe en Portobelo y San Lorenzo.",
    datoCurioso: "Su estratégica posición geográfica como puente natural entre dos océanos permite presenciar en un solo día el amanecer sobre el océano Pacífico y el atardecer en el mar Caribe."
  },
  10: {
    gastronomia: "Rica diversidad culinaria que comprende la contundente bandeja paisa antioqueña, el ajiaco santafereño con guascas, arepas de huevo costeñas, sancocho trifásico y café de clase mundial con denominación de origen.",
    musica: "Patria de la cumbia tradicional y el vallenato declarado Patrimonio Inmaterial con sus cuatro aires de acordeón, sumado a ritmos vibrantes como la salsa caleña, el porro y el currulao del Pacífico.",
    patrimonio: "La ciudad amurallada de Cartagena de Indias, el Paisaje Cultural Cafetero protegido por la UNESCO, el Parque Arqueológico de San Agustín y el Parque Nacional Natural Tayrona.",
    datoCurioso: "Segundo país con mayor biodiversidad en la Tierra y el primero en variedad de aves y orquídeas en todo el mundo, bañado simultáneamente por el océano Pacífico y el mar Caribe."
  },
  11: {
    gastronomia: "Platos tradicionales como el pabellón criollo con carne mechada, arroz, caraotas negras y tajadas, arepas de maíz asadas rellenas (Reina Pepiada), hallacas decembrinas y cachapas dulces con queso telita.",
    musica: "El joropo llanero ejecutado con arpa, cuatro y maracas, las gaitas zulianas decembrinas, los tambores de San Juan de las costas de Barlovento y el calipso de El Callao.",
    patrimonio: "El Parque Nacional Canaima con sus gigantescos tepuyes milenarios y el Salto Ángel, la Ciudad Universitaria de Caracas y el casco colonial de Santa Ana de Coro.",
    datoCurioso: "Posee la caída de agua ininterrumpida más alta del planeta, el Kerepakupai Vená (Salto Ángel), con 979 metros de altura cayendo desde la meseta del Auyán-tepui en la Gran Sabana."
  },
  12: {
    gastronomia: "Fusión de costa y sierra con el ceviche marinero de camarón con chifles, el encebollado de albacora (plato insignia de Guayaquil), locro de papa andino con queso y aguacate y hornado de cerdo.",
    musica: "El nostálgico y lírico pasillo ecuatoriano con guitarra y requinto (Patrimonio de la Humanidad), la marimba esmeraldeña afroecuatoriana y el alegre sanjuanito de las comunidades andinas.",
    patrimonio: "Las Islas Galápagos con su fauna endémica única en el mundo, el Centro Histórico de Quito (primer patrimonio cultural declarado por la UNESCO en 1978) y la ciudad colonial de Cuenca.",
    datoCurioso: "Lleva su nombre por la línea equinoccial que divide la Tierra en dos hemisferios; en el volcán Chimborazo se encuentra el punto más cercano al Sol y más alejado del centro del planeta."
  },
  13: {
    gastronomia: "Capital gastronómica de América, famosa por el ceviche de pescado fresco con limón sutil y choclo, lomo saltado al wok, causa limeña, ají de gallina y cocina nikkei y chifa de fusión milenaria.",
    musica: "Música andina con zampoñas, quenas y charangos, huaynos ancestrales, la marinera norteña con pañuelos al viento y el cajón peruano como pilar de la música afroperuana.",
    patrimonio: "El santuario histórico inca de Machu Picchu (Maravilla del Mundo Moderno), la mítica ciudad del Cusco, las misteriosas Líneas de Nazca y el Lago Titicaca con las islas flotantes de los Uros.",
    datoCurioso: "Cuna del Imperio Inca y de civilizaciones como Caral (la más antigua de América con 5,000 años de historia); en su territorio se cultivan más de 4,000 variedades nativas de papa."
  },
  14: {
    gastronomia: "Cocina andina tradicional y sustanciosa con las salteñas jugosas de carne y verduras, el silpancho cochabambino con carne empanizada y huevo frito, la sopa de maní, el fricasé paceño y el chicharrón.",
    musica: "Folclore andino con la morenada, caporales, diablada y tinku, célebres en el apoteósico Carnaval de Oruro (Patrimonio Oral e Inmaterial de la Humanidad por la UNESCO).",
    patrimonio: "El impresionante Salar de Uyuni (el mayor desierto continuo de sal del planeta), la ciudad histórica minera de Potosí y las ruinas preincaicas de Tiwanaku junto al lago Titicaca.",
    datoCurioso: "Posee el Salar de Uyuni con más de 10,500 kilómetros cuadrados de superficie blanca y las mayores reservas mundiales de litio, funcionando en temporada de lluvias como el espejo natural más grande del mundo."
  },
  15: {
    gastronomia: "Platos típicos del cono sur como las empanadas de pino al horno con carne picada y pasas, pastel de choclo, cazuela criolla, curanto en hoyo de Chiloé y prestigiosos vinos del Valle de Colchagua.",
    musica: "La cueca como danza nacional con coqueteo y pañuelos en parejas, cantos de la Nueva Canción Chilena de Violeta Parra y Víctor Jara, y tradiciones orales de la Isla de Pascua.",
    patrimonio: "El Parque Nacional Torres del Paine en la Patagonia, los misteriosos moáis de piedra de Rapa Nui (Isla de Pascua) y los históricos cerros y ascensores de Valparaíso.",
    datoCurioso: "Es el país más largo y angosto del mundo, extendiéndose a lo largo de 4,300 km de norte a sur entre la cordillera de los Andes y el océano Pacífico, albergando el desierto de Atacama (el más árido del planeta)."
  },
  16: {
    gastronomia: "Cultura gastronómica célebre por el asado a las brasas y cortes como bife de chorizo, las empanadas criollas, el choripán con chimichurri casero, alfajores de dulce de leche y el vino Malbec de Mendoza.",
    musica: "El tango porteño nacido en los arrabales de Buenos Aires (declarado Patrimonio de la Humanidad), acompañado del bandoneón, junto al folclore de chacareras, zambas y el rock nacional en español.",
    patrimonio: "Las majestuosas Cataratas del Iguazú en la selva misionera, el imponente Glaciar Perito Moreno en Santa Cruz, la Quebrada de Humahuaca y los teatros históricos de Buenos Aires.",
    datoCurioso: "El mate es considerado el símbolo patrio de fraternidad y encuentro social más arraigado; el país ha obtenido 3 Copas Mundiales de la FIFA y cuenta con 5 premios Nobel en ciencia y paz."
  },
  17: {
    gastronomia: "Tradición parrillera de carnes selectas con el chivito uruguayo (sándwich de lomo con panceta, jamón y huevo), asado de tira, tortas fritas criollas, alfajores de nieve y el clásico dulce de leche artesanal.",
    musica: "El candombe afro-uruguayo ejecutado por comparsas al ritmo del piano, chico y repique en las Llamadas de Carnaval (Patrimonio de la UNESCO), la murga teatral y el tango del Río de la Plata.",
    patrimonio: "El Barrio Histórico de Colonia del Sacramento fundado por portugueses en 1680, las costas oceánicas de Punta del Este y Cabo Polonio, y el Paisaje Industrial Fray Bentos.",
    datoCurioso: "Es el mayor consumidor per cápita de yerba mate en el mundo, donde es común ver a la gente pasear con termo bajo el brazo; además fue la sede del primer Mundial de Fútbol en 1930 en el Estadio Centenario."
  },
  18: {
    gastronomia: "Rica cocina de origen guaraní destacada por la sopa paraguaya (única sopa sólida del mundo hecha de maíz y queso), el chipá almidón horneado en tatakua, el mbejú crujiente y el bori bori de gallina.",
    musica: "La guarania y la polca paraguaya interpretadas con el arpa paraguaya de 36 cuerdas, instrumento nacional que produce acordes cristalinos y melodías evocadoras del folclore litoraleño.",
    patrimonio: "Las Misiones Jesuíticas Guaraníes de Santísima Trinidad del Paraná y Jesús de Tavarangue (Patrimonio de la Humanidad), y los vastos ecosistemas salvajes del Chaco paraguayo.",
    datoCurioso: "Es el único país de América con dos idiomas oficiales ampliamente hablados por toda la población (español y guaraní), y cuenta con la infusión del tereré (mate helado) declarada Patrimonio Inmaterial de la Humanidad."
  },
  19: {
    gastronomia: "Tradición criolla caribeña con la ropa vieja de carne deshebrada en sofrito de tomate, arroz congrí (moros y cristianos), yuca con mojo de ajo y naranja agria, lechón asado en púa y tostones de plátano verde.",
    musica: "Potencia musical del Caribe creadora del son cubano, la salsa, el mambo, el chachachá, el danzón y la rumba con tambores batá, géneros que influenciaron la música popular mundial.",
    patrimonio: "La Habana Vieja y su sistema de fortificaciones coloniales, el Valle de Viñales con sus mogotes kársticos de cultivo de tabaco, y la ciudad museo colonial de Trinidad.",
    datoCurioso: "Famosa por sus autos clásicos de los años 50 en perfecto funcionamiento (almendrones), sus puros Habanos reconocidos como los mejores del mundo y su sobresaliente escuela de ballet clásico."
  },
  20: {
    gastronomia: "Platos con sabor isleño encabezados por el mangú de plátano verde con los tres golpes (salami, queso frito y huevo), la bandera dominicana (arroz, habichuelas y carne), el sancocho de siete carnes y chicharrón.",
    musica: "Cuna del merengue y la bachata, dos géneros bailables declarados Patrimonio Inmaterial de la Humanidad por la UNESCO, impulsados por la güira metálica, tambora y guitarra de requinto.",
    patrimonio: "La Ciudad Colonial de Santo Domingo (primer asentamiento europeo permanente en América con la primera catedral y fortaleza del Nuevo Mundo) y las paradisíacas costas de Punta Cana.",
    datoCurioso: "Alberga el pico más alto de todas las Antillas del Caribe, el Pico Duarte con 3,087 metros de altura, y el punto más bajo en el Lago Enriquillo, un lago hipersalino habitado por cocodrilos americanos."
  },
  21: {
    gastronomia: "Sabor afrocaribeño y criollo con el griot (trozos de cerdo marinados en cítricos y fritos), el riz collé aux pois (arroz con frijoles), sopa Joumou de calabaza y especias, y plátanos fritos pesés.",
    musica: "El enérgico ritmo de kompa (compas haitiano) bailable, la música de raíces mizik rasin, y las procesiones populares de rara acompañadas de tambores y trompetas de bambú vaksin.",
    patrimonio: "El Parque Histórico Nacional que resguarda la monumental Citadelle Laferrière (la mayor fortaleza militar de las Américas), el Palacio de Sans-Souci y los edificios de Jacmel.",
    datoCurioso: "Fue la primera república negra independiente del mundo y la primera nación de América Latina y el Caribe en lograr su independencia de potencias coloniales en 1804 tras una histórica revolución."
  },
  22: {
    gastronomia: "Famosa por el pollo y cerdo estilo jerk marinado con pimienta gorda de Jamaica y chiles scotch bonnet ahumado en madera dulce, ackee con bacalao salado (plato nacional) y empanadas patty jamaiquinas.",
    musica: "Epicentro musical global cuna del reggae (Patrimonio Cultural de la Humanidad), el ska, rocksteady y dancehall, inmortalizados mundialmente por el legendario cantautor Bob Marley.",
    patrimonio: "Las Montañas Azules y de John Crow declaradas Patrimonio de la Humanidad, las cascadas de Dunn's River Falls en Ocho Ríos y el histórico museo y casa estudio de Bob Marley en Kingston.",
    datoCurioso: "A pesar de ser una isla de menos de 3 millones de habitantes, es una de las superpotencias olímpicas más dominantes de la historia en pruebas de atletismo de velocidad encabezada por Usain Bolt."
  },
  23: {
    gastronomia: "La rica cocina criolla boricua con el mofongo de plátano verde machacado con ajo y chicharrón relleno de mariscos o carne, el lechón asado a la varita de Guavate, arroz con gandules y pasteles de masa en hoja.",
    musica: "Capital mundial de la salsa y el reggaetón moderno, con raíces autóctonas en la bomba con tambores de barril, la plena con panderos narrativos y la música campesina jíbara con cuatro puertorriqueño.",
    patrimonio: "El Sitio Histórico Nacional de San Juan con las fortalezas coloniales del Castillo San Felipe del Morro y San Cristóbal, el Viejo San Juan y el bosque tropical lluvioso El Yunque.",
    datoCurioso: "Conocida cariñosamente como la Isla del Encanto, alberga tres de las cinco bahías bioluminiscentes más brillantes del planeta, destacando Mosquito Bay en la isla de Vieques."
  },
};
