**SISTEMA APRODUCTIVO DE GRANJA** 
Esta página web sirve para registrar la producción de una granja. La idea es poder ingresar los datos de producción y poder ver un resumen de esa producción y también una alerta sobre esa producción.

Para poder desarrollar este proyecto me tocó pedirle ayuda a chat gpt porque yo no teniani la mas minima idea de como se hacía una página wue contuviera tabla sy además de eso las funciones que se necesitaban para llevarlo a cabo. Chat gpt me orientó pero con lo qeu me dió me dí cuenta que no cumplía con los requisitos que me pedia el documento y que además de eso la información qeu se le iba a pedir al usuario estaba incompleta por lo que me tocó modificar el código para que permitiera ingresar los lechones por mes y para qeu utilizara una buena estructura semántica. 

Ahora voy a explicar la lógica del sistema

La página nos  deja registrar tres tipos de animales que son las vacas, las gallinas y los cerdos y la producción que genran. Las vacas generan una cantidad de litros de leche por día, las gallinas los huevos y los cerdos generan lechones (los hijos de los cerdos). Gracias a JS, la página cálcula la producción semanal y mensual. 

Teniendo esta breve introducción voy a indicar el orden y la lógica que se utilizó en app.js 

Primero el usuario ingresa los datos de los animales y su producción en el formulario.
Después JavaScript toma esos datos y realiza algunos cálculos automáticos como:

producción semanal de leche (leche por día × 7)
producción mensual de leche (leche por día × 30)
producción semanal de huevos (huevos por día × 7)
producción mensual de huevos (huevos por día × 30)

También se usan condicionales para generar alertas si se observan problemas en la producción.
Las condiciones que usa el sistema son:

Si la producción de leche por día es menor a 20 litros, aparece la alerta “Producción de leche baja”.
Si la cantidad de gallinas es menor a 5, aparece la alerta “Pocas gallinas”.
Si la cantidad de cerdos es igual a 0, aparece la alerta “No hay cerdos registrados”.

Además el sistema usa localStorage para guardar los datos en el navegador, de esta forma la información no se pierde cuando se recarga la página.

La estructura que temgo es: 

La estructura que manejé fue 
index.html
styles.css
app.js 
README.md 

No utilicé backend porque todo funciona en el navegador 

El objetivo de realizar esta actividad fue primero que todo retarme a aprender nuevas cosas porque esa manera de hacer páginas web para mí es diferente, usar unaestructura semántica en HTML y usar de localStorage para guardar datos

Este proyecto aunque me ayudé con IA lo estudié demasiado

Para crearlo utilicé lo que fue el editor de código, la terminal integrada, el explorador de archivos, y la barra de herramientas 

Un problema que me apareció fue que cerré una llave donde no debía y eso me ocasionó errores pero lo corregí facilmente. 

Autor

Sara Nikol Salgado Villada