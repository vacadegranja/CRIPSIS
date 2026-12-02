import defaults from "./shader.config.json";
import abejaDeLasOrquideas from "./animal-shaders/abeja-de-las-orquideas.json";
import abejorroCuco from "./animal-shaders/abejorro-cuco.json";
import avispaComun from "./animal-shaders/avispa-comun.json";
import buhoCornudo from "./animal-shaders/buho-cornudo.json";
import chotacabrasEuropeo from "./animal-shaders/chotacabras-europeo.json";
import cucoComun from "./animal-shaders/cuco-comun.json";
import cuervoComun from "./animal-shaders/cuervo-comun.json";
import drongoDeColaLarga from "./animal-shaders/drongo-de-cola-larga.json";
import esfingeColibri from "./animal-shaders/esfinge-colibri-de-alas-transparentes.json";
import mariposaCaligo from "./animal-shaders/mariposa-caligo-comun.json";
import mariposaHojaSeca from "./animal-shaders/mariposa-hoja-seca-comun.json";
import mariposaMonarca from "./animal-shaders/mariposa-monarca.json";
import murcielagoPalido from "./animal-shaders/murcielago-palido.json";
import polillaTigre from "./animal-shaders/polilla-tigre-comun.json";
import potoo from "./animal-shaders/potoo.json";
import ardillaTerrestre from "./animal-shaders/ardilla-terrestre-california.json";
import camaleonComun from "./animal-shaders/camaleon.json";
import cebraComun from "./animal-shaders/cebra-comun.json";
import cigarraComun from "./animal-shaders/cigarra-comun.json";
import cigarraEscarlata from "./animal-shaders/cigarra-escarlata.json";
import erizoEuropeo from "./animal-shaders/erizo-europeo.json";
import geckoMadagascar from "./animal-shaders/gecko-madagascar.json";
import insectoPaloVietnam from "./animal-shaders/insecto-palo-vietnam.json";
import jaguar from "./animal-shaders/jaguar.json";
import mantisOrquidea from "./animal-shaders/mantis-orquidea.json";
import orugaCabezaSerpiente from "./animal-shaders/oruga-cabeza-serpiente.json";
import ranaDardoVenenosa from "./animal-shaders/rana-dardo-venenosa.json";
import saltamontesAustraliano from "./animal-shaders/saltamontes-australiano.json";
import serpienteToro from "./animal-shaders/serpiente-toro.json";
import zorroArtico from "./animal-shaders/zorro-artico.json";
import caballitoMarPigmeo from "./animal-shaders/caballito-mar-pigmeo.json";
import cangrejoDecorador from "./animal-shaders/cangrejo-decorador.json";
import dragonAzul from "./animal-shaders/dragon-azul.json";
import dragonDeMar from "./animal-shaders/dragon-de-mar.json";
import lenguadoPavoReal from "./animal-shaders/lenguado-pavo-real.json";
import orca from "./animal-shaders/orca.json";
import pezCirujanoImitador from "./animal-shaders/pez-cirujano-imitador.json";
import pezLeon from "./animal-shaders/pez-leon.json";
import pezLimaArlequin from "./animal-shaders/pez-lima-arlequin.json";
import pezPiedra from "./animal-shaders/pez-piedra.json";
import pezSargazo from "./animal-shaders/pez-sargazo.json";
import pulpoAnillosAzules from "./animal-shaders/pulpo-anillos-azules.json";
import pulpoMimo from "./animal-shaders/pulpo.json";
import sepiaExtravagante from "./animal-shaders/sepia-extravagante.json";
import tiburonAlfombra from "./animal-shaders/tiburon-alfombra.json";

type AnimalShaderSettings = typeof defaults;

export const animalShaderSettings: Partial<Record<string, AnimalShaderSettings>> = {
  "abeja-orquideas": abejaDeLasOrquideas,
  "abejorro-cuco": abejorroCuco,
  "avispa-comun": avispaComun,
  "buho-cornudo": buhoCornudo,
  "chotacabras-europeo": chotacabrasEuropeo,
  "cuco-comun": cucoComun,
  "cuervo-comun": cuervoComun,
  "drongo-cola-larga": drongoDeColaLarga,
  "esfinge-colibri": esfingeColibri,
  "mariposa-caligo": mariposaCaligo,
  "mariposa-hoja-seca": mariposaHojaSeca,
  "mariposa-monarca": mariposaMonarca,
  "murcielago-palido": murcielagoPalido,
  "polilla-tigre": polillaTigre,
  potoo,
  "ardilla-terrestre-california": ardillaTerrestre,
  camaleon: camaleonComun,
  "cebra-comun": cebraComun,
  "cigarra-comun": cigarraComun,
  "cigarra-escarlata": cigarraEscarlata,
  "erizo-europeo": erizoEuropeo,
  "gecko-madagascar": geckoMadagascar,
  "insecto-palo-vietnam": insectoPaloVietnam,
  jaguar,
  "mantis-orquidea": mantisOrquidea,
  "oruga-cabeza-serpiente": orugaCabezaSerpiente,
  "rana-dardo-venenosa": ranaDardoVenenosa,
  "saltamontes-australiano": saltamontesAustraliano,
  "serpiente-toro": serpienteToro,
  "zorro-artico": zorroArtico,
  "caballito-mar-pigmeo": caballitoMarPigmeo,
  "cangrejo-decorador": cangrejoDecorador,
  "dragon-azul": dragonAzul,
  "dragon-de-mar": dragonDeMar,
  "lenguado-pavo-real": lenguadoPavoReal,
  orca,
  "pez-cirujano-imitador": pezCirujanoImitador,
  "pez-leon": pezLeon,
  "pez-lima-arlequin": pezLimaArlequin,
  "pez-piedra": pezPiedra,
  "pez-sargazo": pezSargazo,
  "pulpo-anillos-azules": pulpoAnillosAzules,
  pulpo: pulpoMimo,
  "sepia-extravagante": sepiaExtravagante,
  "tiburon-alfombra": tiburonAlfombra,
};
