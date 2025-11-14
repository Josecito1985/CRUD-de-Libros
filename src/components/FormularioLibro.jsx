import { useState, useEffect } from 'react';

const FormularioLibro = ({ libroEditando, onAgregarLibro, onActualizarLibro, onCancelarEdicion }) => {
    const [formData, setFormData] = useState({
        isbn: '',
        titulo: '',
        autor: '',
        genero: ''
    });

    const [errores, setErrores] = useState({});

    useEffect(() => {
        if (libroEditando) {
            setFormData({
                isbn: libroEditando.isbn,
                titulo: libroEditando.titulo,
                autor: libroEditando.autor,
                genero: libroEditando.genero
            });
        } else {
            setFormData({
                isbn: '',
                titulo: '',
                autor: '',
                genero: ''
            });
        }
        setErrores({});
    }, [libroEditando]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        if (errores[name]) {
            setErrores(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validarFormulario = () => {
        const nuevosErrores = {};

        if (!formData.isbn.trim()) {
            nuevosErrores.isbn = 'El ISBN es obligatorio';
        }

        if (!formData.titulo.trim()) {
            nuevosErrores.titulo = 'El título es obligatorio';
        }

        if (!formData.autor.trim()) {
            nuevosErrores.autor = 'El autor es obligatorio';
        }

        if (!formData.genero.trim()) {
            nuevosErrores.genero = 'El género es obligatorio';
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validarFormulario()) {
            return;
        }

        if (libroEditando) {
            onActualizarLibro({
                titulo: formData.titulo,
                autor: formData.autor,
                genero: formData.genero
            });
        } else {
            onAgregarLibro(formData);
        }
    };

    return (
        <div>
            <div className="card-header">
                <div className={`card-icon ${libroEditando ? 'edit' : 'add'}`}>
                    {libroEditando ? '✏️' : '➕'}
                </div>
                <div>
                    <h2 className="card-title">
                        {libroEditando ? 'Editar Libro' : 'Agregar Nuevo Libro'}
                    </h2>
                    <p className="card-subtitle">
                        {libroEditando ? 'Modifica los datos del libro seleccionado' : 'Completa los datos para agregar un nuevo libro'}
                    </p>
                </div>
            </div>
            
            <form onSubmit={handleSubmit}>
                {/* Campo ISBN */}
                <div className="form-group">
                    <label htmlFor="isbn" className="label">
                        ISBN <span className="required">*</span>
                    </label>
                    <input
                        type="text"
                        id="isbn"
                        name="isbn"
                        value={formData.isbn}
                        onChange={handleChange}
                        disabled={!!libroEditando}
                        className={`input ${errores.isbn ? 'error' : ''} ${libroEditando ? 'disabled' : ''}`}
                        placeholder="Ej: 978-1234567890"
                    />
                    {errores.isbn && (
                        <p className="error-message">{errores.isbn}</p>
                    )}
                </div>

                {/* Campo Título */}
                <div className="form-group">
                    <label htmlFor="titulo" className="label">
                        Título <span className="required">*</span>
                    </label>
                    <input
                        type="text"
                        id="titulo"
                        name="titulo"
                        value={formData.titulo}
                        onChange={handleChange}
                        className={`input ${errores.titulo ? 'error' : ''}`}
                        placeholder="Ej: Cien años de soledad"
                    />
                    {errores.titulo && (
                        <p className="error-message">{errores.titulo}</p>
                    )}
                </div>

                {/* Campo Autor */}
                <div className="form-group">
                    <label htmlFor="autor" className="label">
                        Autor <span className="required">*</span>
                    </label>
                    <input
                        type="text"
                        id="autor"
                        name="autor"
                        value={formData.autor}
                        onChange={handleChange}
                        className={`input ${errores.autor ? 'error' : ''}`}
                        placeholder="Ej: Gabriel García Márquez"
                    />
                    {errores.autor && (
                        <p className="error-message">{errores.autor}</p>
                    )}
                </div>

                {/* Campo Género */}
                <div className="form-group">
                    <label htmlFor="genero" className="label">
                        Género <span className="required">*</span>
                    </label>
                    <input
                        type="text"
                        id="genero"
                        name="genero"
                        value={formData.genero}
                        onChange={handleChange}
                        className={`input ${errores.genero ? 'error' : ''}`}
                        placeholder="Ej: Realismo mágico"
                    />
                    {errores.genero && (
                        <p className="error-message">{errores.genero}</p>
                    )}
                </div>

                {/* Botones */}
                <div className="btn-group">
                    <button
                        type="submit"
                        className={`btn ${libroEditando ? 'btn-primary' : 'btn-primary'}`}
                    >
                        {libroEditando ? '💾 Guardar Cambios' : '📚 Agregar Libro'}
                    </button>
                    
                    {libroEditando && (
                        <button
                            type="button"
                            onClick={onCancelarEdicion}
                            className="btn btn-cancel"
                        >
                            ❌ Cancelar
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default FormularioLibro;