// src/components/TablaLibros.jsx
const TablaLibros = ({ libros, onEliminarLibro, onIniciarEdicion }) => {
    if (libros.length === 0) {
        return (
            <div className="text-center py-8">
                <div className="text-6xl mb-4">📖</div>
                <h2 className="text-xl font-semibold text-gray-600 mb-2">
                    Tu biblioteca está vacía
                </h2>
                <p className="text-gray-500">
                    Comienza agregando tu primer libro usando el formulario.
                </p>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
                📋 Lista de Libros ({libros.length})
            </h2>
            
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                ISBN
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Título
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Autor
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Género
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Acciones
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {libros.map((libro) => (
                            <tr key={libro.isbn} className="hover:bg-gray-50 transition duration-150">
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-mono text-gray-600">
                                    {libro.isbn}
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-800 font-medium">
                                    {libro.titulo}
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-600">
                                    {libro.autor}
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-600">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                        {libro.genero}
                                    </span>
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => onIniciarEdicion(libro.isbn)}
                                            className="text-indigo-600 hover:text-indigo-900 transition duration-150"
                                            title="Editar libro"
                                        >
                                            ✏️ Editar
                                        </button>
                                        <button
                                            onClick={() => onEliminarLibro(libro.isbn)}
                                            className="text-red-600 hover:text-red-900 transition duration-150"
                                            title="Eliminar libro"
                                        >
                                            🗑️ Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TablaLibros;