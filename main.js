let libros = [];

class Libro {
    constructor(tit, autor, isbn) {
        this.titulo = tit;     
        this.autor = autor;
        this.isbn = isbn;
        this._prestado = false; //al principio no lo tenemos prestado
    }
    prestar() {
        this._prestado = true; //esto es que si esta prestado (prestado = true)
    }
    devolver() {
        this._prestado = false; //vuelve a estar disponible
    }
    getEstado() {
        return this._prestado ? "Prestado" : "Disponible";  //true? esta prestado, si no, false = disponible
    }
}



class Biblioteca{
    constructor(nombre){
        this.nombre=nombre;
        this.libros=[];
    }
    agregarLibro(libro){
        this.libros.push(libro);
    }
    buscarPorISBN(isbn){
        return this.libros.find(libro => libro.isbn === isbn); //esto es como el ejercicio del otro dia del id
    }
    prestarLibro(isbn){
        let libro = this.buscarPorISBN(isbn);
            if (libro) {
                libro.prestar();
                console.log(`El libro "${libro.titulo}" ha sido prestado.`);
            } else {
                console.log("No se encontró el libro con ese ISBN.");
            }
    }
    devolverLibro(isbn) {
        let libro = this.buscarPorISBN(isbn);
            if (libro) {
                libro.devolver();
                console.log(`El libro "${libro.titulo}" ha sido devuelto.`);
            } else {
                console.log("No se encontró el libro con ese ISBN.");
            }
    }
    mostrarLibros() {
        console.log(`Biblioteca: ${this.nombre}`);
        this.libros.forEach(libro => {
            console.log(`- ${libro.titulo} (${libro.autor}) → ${libro.getEstado()}`);
        });
    }


}

let libro1 = new Libro("Harry Potter", "Jk", "111");
let libro2 = new Libro("Narnia", "AL", "222");
let libro3 = new Libro("Don Quijote", "Cervantes", "333");

let biblioteca = new Biblioteca("Municipal");

biblioteca.agregarLibro(libro1);
biblioteca.agregarLibro(libro2);
biblioteca.agregarLibro(libro3);

biblioteca.mostrarLibros();

biblioteca.prestarLibro("222");
biblioteca.mostrarLibros();

biblioteca.devolverLibro("222");
biblioteca.mostrarLibros();

