import React, { useState, useEffect } from 'react';

// El nombre de la clave que usaremos en localStorage.
const LOCAL_STORAGE_KEY = 'react-user-list-app';

function UserForm() {
  // Estado para el valor del input actual.
  const [name, setName] = useState('');
  
  // Estado para la lista de usuarios.
  const [users, setUsers] = useState([]);

  // --- EFECTOS ---

  // Cargar usuarios desde localStorage cuando el componente se monta por primera vez.
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
    if (storedUsers) {
      setUsers(storedUsers);
    }
  }, []); // El array vacío [] asegura que esto se ejecute solo una vez.

  // Guardar usuarios en localStorage cada vez que el estado 'users' cambie.
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(users));
  }, [users]); // Este efecto se ejecuta cada vez que 'users' es modificado.

  // --- MANEJADORES DE EVENTOS ---

  // Maneja el envío del formulario.
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue.

    // Validación simple: no añadir nombres vacíos.
    if (!name.trim()) {
      alert('Por favor, ingresa un nombre de usuario.');
      return;
    }

    // Añade el nuevo nombre a la lista de usuarios.
    setUsers([...users, name]);
    
    // Limpia el campo del formulario después de añadir.
    setName(''); 
  };

  // Maneja la eliminación de un usuario.
  const handleDelete = (userToDelete) => {
    // Filtra la lista, manteniendo todos los usuarios excepto el que se va a eliminar.
    const updatedUsers = users.filter(user => user !== userToDelete);
    setUsers(updatedUsers);
  };

  // --- RENDERIZADO DEL COMPONENTE ---

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      
      <h2 style={{ textAlign: 'center' }}>Gestor de Usuarios</h2>

      {/* Formulario para añadir usuarios */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nombre de usuario"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ flexGrow: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit" 
          style={{ padding: '10px 15px', borderRadius: '4px', border: 'none', backgroundColor: '#007BFF', color: 'white', cursor: 'pointer' }}
        >
          Añadir
        </button>
      </form>

      {/* Lista de usuarios guardados */}
      <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Usuarios Guardados</h3>
      {users.length > 0 ? (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {users.map((user, index) => (
            <li 
              key={index} 
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #f0f0f0' }}
            >
              <span>{user}</span>
              <button 
                onClick={() => handleDelete(user)}
                style={{ padding: '5px 10px', borderRadius: '4px', border: 'none', backgroundColor: '#DC3545', color: 'white', cursor: 'pointer' }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p style={{ textAlign: 'center', color: '#888' }}>No hay usuarios guardados.</p>
      )}
    </div>
  );
}

export default UserForm;