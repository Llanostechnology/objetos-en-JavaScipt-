// Podemos definir un objeto como una varianble mas grande con diferetes tipos en su interior, ya que al definirlo igual lo hacemos como una variable que va almacenar un espacio en nuestra memoria del  computador a diferenvia de las variables que cuentan con tipos, los objetos cuentan con metodos, atributos y otras

// Por ejemplo:

//var objeto = {
//    atributo1:0,
//    atributo2:"cadena",
//    atributo3: true,
//   } 

//Podemos acceder a cada atributo de dos maneras

//var objeto = {
//    atributo1:0,
//    atributo2:"cadena",
//    atributo3: true,
//   } 

// La primera seria colocando el nombre del objeto, despues del carácter punto seguido del nombre del atributo
// alert(objeto.atributo1);

// La segunda seria colocar el nombre del objeto y entre corchetes y comillas el nombre del objeto
// alert(objeto["atributo1"]);

//cuando queremos acedder a un atributo del objeto y cambiar su valor, tenemos lo siguiente:

var objeto = {

    atributo1:0,

    atributo2:"cadena",

    atributo3:true
}

objeto.atributo1=10;

alert(objeto.atributo1);