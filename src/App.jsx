import './App.css';
import { useState, useEffect } from 'react';
import { Libro } from './Libro';
import FormularioLibro from './components/FormularioLibro';
import TablaLibros from './components/TablaLibros';

function App() {
    const [libros, setLibros] = useState([]);
    const [libroEditando, setLibroEditando] = useState(null);

    useEffect(() => {
        setLibros(Libro.items);
    }, []);

    const agregarLibro = (nuevoLibro) => {
        try {
            Libro.crear(nuevoLibro.isbn, nuevoLibro.titulo, nuevoLibro.autor, nuevoLibro.genero);
            setLibros([...Libro.items]);
        } catch (error) {
            alert(error.message);
        }
    };

    const eliminarLibro = (isbn) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este libro?')) {
            Libro.eliminar(isbn);
            setLibros([...Libro.items]);
            if (libroEditando && libroEditando.isbn === isbn) {
                setLibroEditando(null);
            }
        }
    };

    const iniciarEdicion = (isbn) => {
        const libro = Libro.buscarPorIsbn(isbn);
        if (libro) {
            setLibroEditando({ ...libro });
        }
    };

    const actualizarLibro = (libroActualizado) => {
        Libro.actualizar(libroEditando.isbn, libroActualizado);
        setLibros([...Libro.items]);
        setLibroEditando(null);
    };

    const cancelarEdicion = () => {
        setLibroEditando(null);
    };

    return (
        <div className="app">
            <div className="container">
                {/* Header */}
                <div className="header">
                    <div className="header-icon">
                        📚
                    </div>
                    <h1 className="title">Gestor de Biblioteca Personal</h1>
                    <p className="subtitle">Organiza y gestiona tu colección de libros de forma fácil y rápida</p>
                </div>

                {/* Contenido Principal */}
                <div className="grid">
                    {/* Formulario */}
                    <div className="card">
                        <FormularioLibro
                            libroEditando={libroEditando}
                            onAgregarLibro={agregarLibro}
                            onActualizarLibro={actualizarLibro}
                            onCancelarEdicion={cancelarEdicion}
                        />
                    </div>

                    {/* Tabla */}
                    <div className="card">
                        <TablaLibros
                            libros={libros}
                            onEliminarLibro={eliminarLibro}
                            onIniciarEdicion={iniciarEdicion}
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="footer">
                    <p>Tu biblioteca personal - {libros.length} libro{libros.length !== 1 ? 's' : ''} en colección</p>
                </div>
            </div>
        </div>
    );
}

export default App;