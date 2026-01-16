const interruptor = document.querySelector(".interruptor");

interruptor.addEventListener("click", () => {
 /* if(interruptor.classList.contains("encendido")){
    interruptor.classList.remove("encendido");
   } else {
    interruptor.classList.add("encendido");
   }*/
   interruptor.classList.toggle("encendido")
});
