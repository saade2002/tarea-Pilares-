class cabeceraPagina {
   titulo: string;
   color: string;
   fuente: string;
   alineacion: string;
//se agrego la p al final para que sea el parametro
   constructor (tituloP:string, colorP:string, fuenteP:string, alineacionP:string){
    this.titulo= tituloP;
    this.color= colorP;
    this.fuente= fuenteP;
    this.alineacion= alineacionP;
   }
   //metodo 1
met1(){
        return `Soy  el titulo ${this.titulo} y  soy de color ${this.color} y mi font es ${this.fuente}`


    }

    //metodo 2
definirAlineacion(alineacion: "centrado" | "derecha" | "izquierda"): string {
    this.alineacion = alineacion;
    return `La alineación del título es ${this.alineacion}`;
  }


//metodo 3
 propiedades()  {
 return `Soy el titulo ${this.titulo} y mi color es ${this.color}  mi font es ${this.fuente} y mi alineacion esa ${this.alineacion} `

 }

    } 
    // Ejercicio 2

    class calculadora{
        sumar  (a: number, b: number): number {
    return a + b;
  }
  restar  (a: number, b: number): number {
    return a - b;

  }
  multiplicar  (a: number, b: number): number {
    return a *b;

  }

  dividir  (a: number, b: number): number {
    return a / b;
  }

  potencia  (a: number, b: number): number {
    return Math.pow(a, b);
  }
Factorial(a: number): number {

  if (a === 0) {
    return 1;
  }
  

  return a * this.Factorial(a - 1);
}
    }


    //ejecicio 3
    class cancion{
public titulo: string;
public genero: String;
private autor: string;

constructor (tituloP:string, generoP:string, autorP:string){
    this.titulo= tituloP;
    this.genero= generoP;
    this.autor= autorP;
}   


  public setAutor(autor: string): void {
    this.autor = autor;
  }
  // Setter para autor
  public getAutor(): string {
    return this.autor;
  }

    }

    class cuenta {

        nombre: string;
        cantidad: number;
        tipoCuenta: string;
        numeroCuenta: string;

        constructor (nombreP:string, cantidadP:number, tipoCuentaP:string, numeroCuentaP:string){
            this.nombre= nombreP;
            this.cantidad= cantidadP;
            this.tipoCuenta= tipoCuentaP;
            this.numeroCuenta= numeroCuentaP;
        }   

        depositar(): void {
    if (this.cantidad < 5) {
      console.log("El valor a depositar debe ser mayor a $5.00");
    } else {
      console.log(`Depósito realizado correctamente: $${this.cantidad}`);
    }
  }

  retirar(retiro: number): void {
    if (retiro < 5) {
      console.log("El retiro debe ser mayor a $5.00");
      return;
    }
  
  if (retiro > this.cantidad) {
      console.log("Fondos insuficientes");
      return;
    } 
    else {
      this.cantidad -= retiro;
      console.log(`Retiro realizado correctamente: $${retiro}. Saldo restante: $${this.cantidad}`);
    } 

  }
     Datos(): void {  
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Tipo de cuenta: ${this.tipoCuenta}`);
    console.log(`Número de cuenta: ${this.numeroCuenta}`);
  }
    }


    //ejercicio 5

    class Persona {
  nombre: string;
  apellido: string;
  direccion: string;
  telefono: string;
 edad: number;

 constructor(nombreP: string, apellidoP: string, direccionP: string, telefonoP: string, edadP: number) {
  this.nombre = nombreP;
  this.apellido = apellidoP; 
  this.direccion = direccionP;
  this.telefono = telefonoP;
  this.edad = edadP;
 }

 esMayorDeEdad(): void {
    if (this.edad >= 18) {
      console.log("Es mayor de edad");
    } else {
      console.log("Es menor  de edad");
    }
  }
}

class Empleado extends Persona {
   sueldo: number=0; ;
  constructor(nombreP: string, apellidoP: string, direccionP: string, telefonoP: string, edadP: number){
    super(nombreP, apellidoP, direccionP, telefonoP, edadP); 

  }

  public cargarSueldo(sueldo: number): void {
    this.sueldo = sueldo;
  }


  public imprimirSueldo(): void {
    console.log(`Sueldo: $${this.sueldo}`);
  }


  public mostrarDatos(): void {
   
    console.log(`Nombre: ${this.nombre} ${this.apellido}`);
    console.log(`Dirección: ${this.direccion}`);
    console.log(`Teléfono: ${this.telefono}`);
    console.log(`Edad: ${this.edad}`);
  }
}


