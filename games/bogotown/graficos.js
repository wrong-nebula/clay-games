// En iPhone el sistema puede quitarle los gráficos a la página: al empezar, si la anterior todavía no los devolvió, o jugando.
// Entonces crear el renderizador falla y no hay nada que arreglar por dentro: se espera un momento y se carga otra vez, dos
// veces como mucho, para no quedar dando vueltas. En computador, una vez, y sólo mientras carga: jugando, Three recupera el
// contexto solo.
import {telefono} from './telefono.js'
const CLAVE='bogotown.graficos',VECES=2,VENTANA=1800000,JUGADO=180000
export {telefono as movil}
// Cuántas recargas van desde la última vez que se pudo jugar tres minutos. Devuelve si se puede otra, y la anota. Con una
// ventana de tres minutos, un celular que tarda más de uno en caerse no agotaba nunca la cuenta.
export function otraVez(guardar=globalThis.sessionStorage,ahora=Date.now(),veces=VECES){
 let van=[]
 try{van=(JSON.parse(guardar.getItem(CLAVE))||[]).filter(t=>ahora-t<VENTANA&&t<=ahora)}catch{}
 if(van.length>=veces)return false
 // Sin dónde anotar no se recarga: podría no parar nunca.
 try{guardar.setItem(CLAVE,JSON.stringify([...van,ahora]))}catch{return false}
 return true
}
let saliendo=false,volviendo=false,dentro=false
// juego.js avisa al quitar la pantalla de carga.
globalThis.addEventListener?.('juego-listo',()=>{
 dentro=true
 setTimeout(()=>{try{sessionStorage.removeItem(CLAVE)}catch{}},JUGADO)
})
export function volver(avisar,espera=1500,veces=telefono?VECES:1){
 if(saliendo||volviendo)return
 volviendo=true
 // Sin red, recargar cambia el juego por la página de error del navegador.
 if(globalThis.navigator?.onLine===false||!otraVez(undefined,undefined,veces))return avisar(false)
 avisar(true)
 // Guarda dónde iba el jugador (juego.js).
 dispatchEvent(new Event('guardar-lugar'))
 // Darle tiempo al sistema de recoger lo que soltó.
 setTimeout(()=>location.reload(),espera)
}
// Una pestaña guardada abre la página de una versión anterior con casi todos sus módulos, también guardados, y los que faltan
// llegan ya de la nueva. No encajan, y la carga fallaba a los varios segundos. Comparar con otro módulo no sirve: también
// puede salir de lo guardado. Por eso se le pregunta al servidor, sin esperar la respuesta para seguir cargando. Si es otra,
// se pide la página de nuevo, una vez por versión y nunca con el juego ya abierto.
export async function actualizar(pagina=globalThis.document?.documentElement?.dataset.version,pedir=()=>fetch('./version.js',{cache:'no-store',priority:'high'}),donde=()=>sessionStorage,recargar=()=>location.reload()){
 // Sin red, sin respuesta o sin dónde anotar no se recarga: podría no parar nunca.
 try{
  const r=await pedir(),actual=r.ok&&/'(V[\d.]+)'/.exec(await r.text())?.[1]
  if(!pagina||!actual||pagina===actual||dentro||volviendo)return false
  const guardar=donde()
  if(guardar.getItem('bogotown.version')===actual)return false
  guardar.setItem('bogotown.version',actual)
 }catch{return false}
 saliendo=true
 recargar()
 return true
}
export async function abrirGraficos(lienzo,opciones,avisar){
 // Clay: static pinned build, skip live version reload check
 const gl=lienzo.getContext('webgl2',opciones)
 if(!gl)return gl
 if(gl.isContextLost()){
  const volvio=await new Promise(r=>{
   lienzo.addEventListener('webglcontextlost',e=>e.preventDefault(),{once:true})
   lienzo.addEventListener('webglcontextrestored',()=>r(true),{once:true});setTimeout(()=>r(false),2500)
  })
  if(!volvio){volver(avisar);return new Promise(()=>{})}
 }
 if(!telefono){
  // Los programas y texturas a medio crear no sobreviven: la carga terminaba en error. Jugando se espera a que vuelva.
  lienzo.addEventListener('webglcontextlost',()=>{
   if(!dentro)return volver(avisar)
   setTimeout(()=>{if(gl.isContextLost())volver(avisar)},10000)
  })
  return gl
 }
 lienzo.addEventListener('webglcontextlost',e=>{e.preventDefault();volver(avisar)})
 // Al salir, devolver los gráficos ya y no cuando el sistema recoja la página: la siguiente carga los necesita.
 const perder=gl.getExtension('WEBGL_lose_context')
 addEventListener('pagehide',()=>{saliendo=true;perder?.loseContext()})
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 return gl
}
