// Los métodos son las acciones que puede realizar un objeto, por ejemplo si tuvieramos un objeto llamado persona los metodos podrian ser nadar, correr, comer, respirar, etc. Cualquier acción podria realizar un objeto.
//Esta seria la forma de declarar un objeto.

var objeto = {
    atributo1:0,
    atributo2:"cadena",
    atributo3: true,

    cambiar:function(){

        objeto.atributo1=100;
    }
}

objeto.cambiar();

alert(objeto.atributo1);

//Los metodos se definen como las variables, se coloca el nombre, el carácter dos puntos(:) y seguido de la palabra reservada function, dentro del metodo colocamos todo el codigo que deseamos ejecutar, en nuestro método estamos accediendo al atributo1 a cambiar el valor que tiene de 0 por el valor 100.
// cambiar: function(){
//objeto.atributo1=100;
//} 
//para ejecutar el metodo tenemos que llamarlo, primero colocamos el nombre del objeto seguido del carácter punto(.) y a continuación el nombre del metodo:
// objeto.cambiar();
