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
};
