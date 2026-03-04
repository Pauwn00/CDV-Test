import { useState } from 'react'
import './Portal.css'
import { portalData } from '../data/portalData'
import Asistente from './Asistente'

function Portal({ user, onLogout }) {
  const [seccionActiva, setSeccionActiva] = useState(null)
  const [mostrarAsistente, setMostrarAsistente] = useState(false)

  const secciones = [
    { key: 'productos', label: 'Productos / Servicios', icon: '📦' },
    { key: 'pricing', label: 'Pricing / Modelo Comercial', icon: '💰' },
    { key: 'procesoVentas', label: 'Proceso de Ventas', icon: '🚀' },
    { key: 'faq', label: 'FAQ / Incidencias', icon: '❓' }
  ]

  const renderProductos = () => {
    const { productos } = portalData
    return (
      <div className="contenido-seccion">
        <h2>{productos.titulo}</h2>
        <p className="descripcion-seccion">{productos.descripcion}</p>
        <div className="grid-servicios">
          {productos.items.map((item) => (
            <div key={item.id} className="card-servicio">
              <h3>{item.nombre}</h3>
              <p className="descripcion-item">{item.descripcion}</p>
              <div className="detalles">
                <strong>Incluye:</strong>
                <ul>
                  {item.detalles.map((detalle, idx) => (
                    <li key={idx}>{detalle}</li>
                  ))}
                </ul>
              </div>
              <div className="duracion">
                <strong>Duración:</strong> {item.duracion}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const renderPricing = () => {
    const { pricing } = portalData
    return (
      <div className="contenido-seccion">
        <h2>{pricing.titulo}</h2>
        <p className="descripcion-seccion">{pricing.descripcion}</p>
        <div className="grid-pricing">
          {pricing.items.map((item) => (
            <div key={item.id} className="card-pricing">
              <div className="header-pricing">
                <h3>{item.nombre}</h3>
                {item.precio && <div className="precio">{item.precio}</div>}
              </div>
              <p className="descripcion-item">{item.descripcion}</p>
              
              {item.modelo && (
                <div className="detalle-precio">
                  <strong>Modelo:</strong>
                  {Array.isArray(item.modelo) ? (
                    <ul>
                      {item.modelo.map((m, idx) => <li key={idx}>{m}</li>)}
                    </ul>
                  ) : (
                    <p>{item.modelo}</p>
                  )}
                </div>
              )}

              {item.rangos && (
                <div className="detalle-precio">
                  <strong>Rangos por complejidad:</strong>
                  <ul>
                    {item.rangos.map((rango, idx) => (
                      <li key={idx}>{rango}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.niveles && (
                <div className="detalle-precio">
                  <strong>Niveles de soporte:</strong>
                  <ul>
                    {item.niveles.map((nivel, idx) => (
                      <li key={idx}>{nivel}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.incluye && (
                <div className="detalle-precio">
                  <strong>Incluye:</strong>
                  <ul>
                    {item.incluye.map((inc, idx) => <li key={idx}>{inc}</li>)}
                  </ul>
                </div>
              )}

              {item.aplicable && (
                <div className="detalle-precio">
                  <strong>Aplicable a:</strong>
                  <ul>
                    {item.aplicable.map((ap, idx) => (
                      <li key={idx}>{ap}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  const renderProcesoVentas = () => {
    const { procesoVentas } = portalData
    return (
      <div className="contenido-seccion">
        <h2>{procesoVentas.titulo}</h2>
        <p className="descripcion-seccion">{procesoVentas.descripcion}</p>
        <div className="timeline-ventas">
          {procesoVentas.items.map((fase, idx) => (
            <div key={fase.id} className="fase-venta">
              <div className="numero-fase">{idx + 1}</div>
              <div className="contenido-fase">
                <h3>{fase.nombre}</h3>
                <p className="descripcion-item">{fase.descripcion}</p>
                
                <div className="pasos">
                  <strong>Pasos:</strong>
                  <ol>
                    {fase.pasos.map((paso, pidx) => (
                      <li key={pidx}>{paso}</li>
                    ))}
                  </ol>
                </div>

                <div className="duracion-fase">
                  <strong>Duración:</strong> {fase.duracion}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const renderFAQ = () => {
    const { faq } = portalData
    return (
      <div className="contenido-seccion">
        <h2>{faq.titulo}</h2>
        <p className="descripcion-seccion">{faq.descripcion}</p>
        <div className="lista-faq">
          {faq.preguntas.map((item) => (
            <div key={item.id} className="item-faq">
              <div className="pregunta">
                <strong>Q: {item.pregunta}</strong>
              </div>
              <div className="respuesta">
                <p><strong>A:</strong> {item.respuesta}</p>
              </div>
              <div className="categoria-faq">
                <span className="badge">{item.categoria}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const renderContenido = () => {
    switch(seccionActiva) {
      case 'productos':
        return renderProductos()
      case 'pricing':
        return renderPricing()
      case 'procesoVentas':
        return renderProcesoVentas()
      case 'faq':
        return renderFAQ()
      default:
        return (
          <div className="contenido-inicial">
            <div className="welcome-card">
              <h2>Bienvenido al Portal de CDV Consulting</h2>
              <p>Selecciona una sección para explorar información sobre nuestros servicios, precios, proceso de ventas y preguntas frecuentes.</p>
              <div className="cards-introduccion">
                {secciones.map(seccion => (
                  <div
                    key={seccion.key}
                    className="card-intro"
                    onClick={() => setSeccionActiva(seccion.key)}
                  >
                    <div className="icono">{seccion.icon}</div>
                    <h3>{seccion.label}</h3>
                    <p>Haz clic para explorar →</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="portal-container">
      <div className="portal-header">
        <div className="header-content">
          <h1>📊 SALESTRATEGY TECHNOLOGIES - Portal de Información</h1>
          <p>Centro de información y asistencia</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn-asistente"
            onClick={() => setMostrarAsistente(!mostrarAsistente)}
          >
            🤖 {mostrarAsistente ? 'Cerrar' : 'Abrir'} Asistente
          </button>
          <button className="btn-logout" onClick={onLogout}>
            Cerrar Sesión
          </button>
        </div>
      </div>

      <div className="portal-body">
        <div className="portal-sidebar">
          <nav className="navegacion-principal">
            <button
              className={`nav-btn ${!seccionActiva ? 'activo' : ''}`}
              onClick={() => setSeccionActiva(null)}
            >
              🏠 Inicio
            </button>
            {secciones.map(seccion => (
              <button
                key={seccion.key}
                className={`nav-btn ${seccionActiva === seccion.key ? 'activo' : ''}`}
                onClick={() => setSeccionActiva(seccion.key)}
              >
                {seccion.icon} {seccion.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="portal-main">
          {mostrarAsistente ? (
            <Asistente onMinimizar={() => setMostrarAsistente(false)} />
          ) : (
            renderContenido()
          )}
        </div>
      </div>

      <div className="portal-footer">
        <p>© 2026 CDV Consulting - Transformación Digital Soberana</p>
      </div>
    </div>
  )
}

export default Portal
