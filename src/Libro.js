export class Libro {
    constructor(isbn, titulo, autor, genero) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.autor = autor;
        this.genero = genero;
    }

    // Array estático para almacenar todos los libros
    static items = Libro.cargarDesdeLocalStorage();

    // Cargar datos desde localStorage
    static cargarDesdeLocalStorage() {
        const datosGuardados = localStorage.getItem('bibliotecaPersonal');
        return datosGuardados ? JSON.parse(datosGuardados) : [];
    }

    // Guardar en localStorage
    static save() {
        localStorage.setItem('bibliotecaPersonal', JSON.stringify(Libro.items));
    }

    // Crear nuevo libro
    static crear(isbn, titulo, autor, genero) {
        // Validar que no exista un libro con el mismo ISBN
        const libroExistente = Libro.items.find(libro => libro.isbn === isbn);
        if (libroExistente) {
            throw new Error('Ya existe un libro con este ISBN');
        }

        const nuevoLibro = new Libro(isbn, titulo, autor, genero);
        Libro.items.push(nuevoLibro);
        Libro.save();
        return nuevoLibro;
    }

    // Eliminar libro por ISBN
    static eliminar(isbn) {
        const indice = Libro.items.findIndex(libro => libro.isbn === isbn);
        if (indice !== -1) {
            Libro.items.splice(indice, 1);
            Libro.save();
            return true;
        }
        return false;
    }

    // Actualizar libro
    static actualizar(isbn, nuevosDatos) {
        const libro = Libro.items.find(libro => libro.isbn === isbn);
        if (libro) {
            // Actualizar solo las propiedades permitidas
            if (nuevosDatos.titulo !== undefined) libro.titulo = nuevosDatos.titulo;
            if (nuevosDatos.autor !== undefined) libro.autor = nuevosDatos.autor;
            if (nuevosDatos.genero !== undefined) libro.genero = nuevosDatos.genero;
            
            Libro.save();
            return libro;
        }
        return null;
    }

    // Buscar libro por ISBN
    static buscarPorIsbn(isbn) {
        return Libro.items.find(libro => libro.isbn === isbn);
    }
}