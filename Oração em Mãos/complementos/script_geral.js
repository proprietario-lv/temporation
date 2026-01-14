let oraçãoNaPagina = {
    add: (texto) =>{
        document.querySelector("#elemento_primario").style.display = "none";
        document.querySelector("#elemento_secundario").innerHTML = texto;
        document.querySelector("#elemento_secundario").style.display = "flex";

        document.querySelector("header button").style.display = 'block';
    },

    exit: () =>{
        document.querySelector("#elemento_primario").style.display = "flex";
        document.querySelector("#elemento_secundario").innerHTML = '';
        document.querySelector("#elemento_secundario").style.display = "none";

        document.querySelector("header button").style.display = 'none';
    }
}