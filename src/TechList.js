// src/TechList.js
function TechList() {
  // Array de objetos con id y nombre
  const tecnologias = [
    { id: 1, nombre: 'React' },
    { id: 2, nombre: 'JavaScript' },
    { id: 3, nombre: 'HTML' },
    { id: 4, nombre: 'CSS' },
    { id: 5, nombre: 'Git' },
    { id: 6, nombre: 'GitHub' },
    { id: 7, nombre: 'Node.js' },
    { id: 8, nombre: 'Express' },
  ];

  return (
    <div style={{ margin: '20px 0', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h2>Tecnologías Web:</h2>
      <ul>
        {tecnologias.map((tech) => (
          <li key={tech.id} style={{ margin: '5px 0', padding: '5px' }}>
            {tech.nombre}
          </li>
        ))}
      </ul>
      <p>Total: {tecnologias.length} tecnologías</p>
    </div>
  );
}

export default TechList;