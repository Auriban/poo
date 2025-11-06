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
}

