//Cuando vamos a crear un objeto lo primero que se ejecuta es el construtor cuando creamos un odjeto utilizamos la palabra reservada"new", en ese momento se ejecuta el constructor.

//Finalmente vamos a ver la sintaxis de cómo se declara un objeto y cómo se crea un objeto:

function objeto(nombre){

    this.atrubuto1=0;

    this.atributo2="cadena";

    this.atributo3=true;

    this.cambiar = function(nombre){

        this.atributo1 = 100;

        this.atributo2 = nombre;


    }

}

var objetoX = new objeto();
objetoX.cambiar("José");


alert(objetoX.atributo2);

// estrictamente la creacón de un objeto se hace con una función, en nuestro ejemplo le colocamos el nombre "objeto":
// function objeto(nombre){
 
//Para acceder a los atributos de un objeto utilizamos la palabra reservada "this".
// Esta es le esta indicando que estamos accediendon a nuestros propios atributos, ya que en ralación con esta clase vamos a crear distintos objetos y cada objeto tiene sus propios atributos:

//this.atributo1=0;
//this.atributo2="cadena";
//this.atributo3=true;

//Para declarar un método colocamos la palabra recervada "this" seguida del carácter punto".", luego colocamos el nombre del método. si necesitamos recibir parámetros los colocamos entre los paréntesis y  los utilizamos como en cualquier función.
 
// this.cambiar = funtion(nombre){
//    this.atributo1=100;
//    this.atributo2=nombre;
// }

// Para crear un objeto utilizamos la palabra reservada "new" seguida de lo que ya definimos previamente:
// var objetoX = new objeto();

// si queremos  definir más objetos lo que tenemos que hacer es únicamente asignarles un nombre diferente, por ejemplo:

// var objetoY = new objeto();
// var objetoZ = new objeto();

//Si queremos ejecutar un método de un objeto, colocamos el nombre del objeto seguido del caracter punto "." y el nombre de método con sus respectivos  parámetros si son necesarios:

// objetoX.cambiar("José");

//Para acceder a los atributos del método, solo colocamos el nombre del método seguido del caracter punto"." y el nombre del atributo:

// alert(objetoX.atributo2);