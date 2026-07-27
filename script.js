/* =======================================================
   PARA SAMI 💜
   SCRIPT.JS
   Parte 1/5
=======================================================*/


/*=======================================*/
/* ELEMENTOS */
/*=======================================*/

const abrir = document.getElementById("abrir");

const continuar = document.getElementById("continuar");

const reiniciar = document.getElementById("reiniciar");

const tarjetas = document.querySelectorAll(".card");

const volver = document.querySelectorAll("[data-back]");

const pantallas = document.querySelectorAll(".pantalla");





/*=======================================*/
/* FUNCIÓN */
/* CAMBIAR PANTALLA */
/*=======================================*/

function mostrarPantalla(id){

    pantallas.forEach(pantalla=>{

        pantalla.classList.add("oculto");

    });

    const destino=document.getElementById(id);

    if(destino){

        destino.classList.remove("oculto");

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    }

}





/*=======================================*/
/* PANTALLA INICIAL */
/*=======================================*/

window.addEventListener("load",()=>{

    mostrarPantalla("inicio");

});





/*=======================================*/
/* ABRIR REGALO */
/*=======================================*/

abrir.addEventListener("click",()=>{

    mostrarPantalla("intro");

});





/*=======================================*/
/* CONTINUAR */
/*=======================================*/

continuar.addEventListener("click",()=>{

    mostrarPantalla("menu");

});





/*=======================================*/
/* REINICIAR */
/*=======================================*/

reiniciar.addEventListener("click",()=>{

    mostrarPantalla("inicio");

});
/* =======================================================
   PARTE 2
   TARJETAS + VOLVER
=======================================================*/


/*=======================================*/
/* ABRIR CADA TARJETA */
/*=======================================*/

tarjetas.forEach((tarjeta)=>{

    tarjeta.addEventListener("click",()=>{

        const destino = tarjeta.dataset.target;

        mostrarPantalla(destino);

    });

});





/*=======================================*/
/* VOLVER AL MENÚ */
/*=======================================*/

volver.forEach((boton)=>{

    boton.addEventListener("click",()=>{

        mostrarPantalla("menu");

    });

});





/*=======================================*/
/* EFECTO HOVER EN TARJETAS */
/*=======================================*/

tarjetas.forEach((tarjeta)=>{

    tarjeta.addEventListener("mouseenter",()=>{

        tarjeta.style.transition=".35s";

        tarjeta.style.transform="translateY(-18px) scale(1.04)";

    });

});



tarjetas.forEach((tarjeta)=>{

    tarjeta.addEventListener("mouseleave",()=>{

        tarjeta.style.transform="";

    });

});





/*=======================================*/
/* EFECTO EN BOTONES */
/*=======================================*/

const botones = document.querySelectorAll("button");

botones.forEach((boton)=>{

    boton.addEventListener("mousedown",()=>{

        boton.style.transform="scale(.96)";

    });



    boton.addEventListener("mouseup",()=>{

        boton.style.transform="";

    });



    boton.addEventListener("mouseleave",()=>{

        boton.style.transform="";

    });

});





/*=======================================*/
/* SCROLL AL PRINCIPIO */
/*=======================================*/

window.addEventListener("hashchange",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});