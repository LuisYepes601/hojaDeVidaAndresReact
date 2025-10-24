import React, { useState, useEffect } from "react";

// 🔗 Base URL de la API
const API_BASE = "https://hojadevidaapi.onrender.com/api/experiencias";

// ✅ ID del usuario (ajústalo si cambia)
const USER_ID = "68f69164c434421622bbbafc";

const Admin = () => {
  const [experiencias, setExperiencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Campos del formulario
  const [titulo, setTitulo] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [logros, setLogros] = useState("");
  const [tecnologias, setTecnologias] = useState("");

  // Cargar experiencias al montar el componente
  useEffect(() => {
    loadExperiencias();
  }, []);

  // 🔹 Obtener experiencias del usuario
  const loadExperiencias = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/usuario/${USER_ID}`);
      if (!res.ok) throw new Error("Error al obtener experiencias");
      const data = await res.json();
      setExperiencias(data);
      setError(null);
    } catch (err) {
      console.error("❌ Error al cargar:", err);
      setError("Error al cargar experiencias desde la API.");
      setExperiencias([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Crear nueva experiencia
  const handleSubmit = async (e) => {
    e.preventDefault();

    const nuevaExperiencia = {
      titulo,
      empresa,
      periodo,
      ubicacion,
      descripcion,
      logros,
      tecnologias,
      usuarioReferencia: USER_ID,
    };

    console.log("📤 Enviando a la API:", nuevaExperiencia);

    try {
      const res = await fetch(`${API_BASE}/crear`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaExperiencia),
      });

      const data = await res.json();
      console.log("📥 Respuesta del servidor:", res.status, data);

      if (!res.ok) throw new Error(data.message || "Error en la petición");

      alert("✅ Experiencia creada con éxito");
      resetForm();
      await loadExperiencias();
    } catch (err) {
      console.error("❌ Error al crear experiencia:", err);
      setError("Error al crear la experiencia. Ver consola.");
    }
  };

  // 🔹 Eliminar experiencia
  const handleDelete = async (id) => {
    if (!window.confirm("¿Estás seguro de eliminar esta experiencia?")) return;

    try {
      console.log(`🗑️ Eliminando experiencia con ID: ${id}`);
      const res = await fetch(`${API_BASE}/eliminar/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      console.log("📥 Respuesta del servidor:", res.status, data);

      if (!res.ok) throw new Error(data.message || "Error al eliminar");

      alert("🗑️ Experiencia eliminada correctamente");
      await loadExperiencias();
    } catch (err) {
      console.error("❌ Error al eliminar:", err);
      setError("Error al eliminar la experiencia. Ver consola.");
    }
  };

  // 🔹 Limpiar formulario
  const resetForm = () => {
    setTitulo("");
    setEmpresa("");
    setPeriodo("");
    setUbicacion("");
    setDescripcion("");
    setLogros("");
    setTecnologias("");
  };

  if (loading) {
    return (
      <main className="container">
        <p>Cargando experiencias...</p>
      </main>
    );
  }

  return (
    <main className="container">
      <section className="page-header">
        <h1>Panel Administrativo - Experiencias</h1>
        <p>Gestiona las experiencias profesionales del portafolio.</p>
      </section>

      {error && (
        <div
          className="error-message"
          style={{
            color: "red",
            marginBottom: "20px",
            padding: "10px",
            border: "1px solid red",
            borderRadius: "5px",
          }}
        >
          {error}
        </div>
      )}

      <div className="admin-layout">
        {/* 🧾 Formulario */}
        <div className="admin-form">
          <h2>Nueva Experiencia</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Título:</label>
              <input
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Empresa:</label>
              <input
                type="text"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Período:</label>
              <input
                type="text"
                value={periodo}
                onChange={(e) => setPeriodo(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Ubicación:</label>
              <input
                type="text"
                value={ubicacion}
                onChange={(e) => setUbicacion(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Descripción:</label>
              <textarea
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows="4"
                required
              />
            </div>

            <div className="form-group">
              <label>Logros:</label>
              <textarea
                value={logros}
                onChange={(e) => setLogros(e.target.value)}
                rows="3"
                placeholder="Separados por comas"
              />
            </div>

            <div className="form-group">
              <label>Tecnologías:</label>
              <input
                type="text"
                value={tecnologias}
                onChange={(e) => setTecnologias(e.target.value)}
                placeholder="React, Node.js, etc."
              />
            </div>

            <button type="submit" className="btn-primary">
              Crear Experiencia
            </button>
          </form>
        </div>

        {/* 📋 Lista de experiencias */}
        <div className="admin-list">
          <h2>Experiencias del Usuario</h2>
          <button
            onClick={loadExperiencias}
            className="btn-secondary"
            style={{ marginBottom: "20px" }}
          >
            Recargar Lista
          </button>

          {experiencias.length === 0 ? (
            <p>No hay experiencias registradas.</p>
          ) : (
            <div className="experiencias-list">
              {experiencias.map((exp) => (
                <div key={exp._id} className="experiencia-item">
                  <div className="experiencia-header">
                    <h3>{exp.titulo}</h3>
                    <div className="experiencia-actions">
                      <button
                        onClick={() => handleDelete(exp._id)}
                        className="btn-delete"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                  <p>
                    <strong>Empresa:</strong> {exp.empresa}
                  </p>
                  <p>
                    <strong>Período:</strong> {exp.periodo}
                  </p>
                  {exp.ubicacion && (
                    <p>
                      <strong>Ubicación:</strong> {exp.ubicacion}
                    </p>
                  )}
                  <p>
                    <strong>Descripción:</strong> {exp.descripcion}
                  </p>
                  {exp.logros && (
                    <p>
                      <strong>Logros:</strong> {exp.logros}
                    </p>
                  )}
                  {exp.tecnologias && (
                    <p>
                      <strong>Tecnologías:</strong> {exp.tecnologias}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Admin;
