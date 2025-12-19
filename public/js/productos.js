console.log("Acceso a archivo de productos");

let productos=[
    {
        nombre:"Cuaderno",
        precio:2.00,
        categoria:"utiles"
    },
    {
        nombre:"Lapiz",
        precio:0.50,
        categoria:"utiles"
    },
    {
        nombre:"Mochila",
        precio:15.00,
        categoria:"accesorios"
    },
    {
        nombre:"Mochila2",
        precio:15.00,
        categoria:"accesorios"
    },
    {
        nombre:"Mochila2",
        precio:15.00,
        categoria:"accesorios"
    }
]

console.log(productos);

var btn_mostrar=document.getElementById("btn_mostrar");
var btn_calcular=document.getElementById("btn_calcular");
var tabla=document.getElementById("tabla_contenido");
var txt_resultado=document.getElementById("txt_total");

function mostrarProductos(){
     tabla.innerHTML = "";

    productos.forEach((p) => {

        let fila = `
            <tr>
                <td>${p.nombre}</td>
                <td>$${p.precio.toFixed(2)}</td>
                <td>${p.categoria}</td>
            </tr>
        `;

        tabla.innerHTML += fila;
    });
}
function calcularTotal(){
    let total=0;
    for(let i=0; i<productos.length;i++){
        total+=parseFloat(productos[i].precio.toFixed(2));
    }
    return total.toFixed(2);
};



mostrarProductos();


btn_mostrar.addEventListener("click", function(){
mostrarProductos();
});

btn_calcular.addEventListener("click", function(){
txt_resultado.innerHTML=calcularTotal();
});
