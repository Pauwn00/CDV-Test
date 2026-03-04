import { useState, useMemo, useRef, useEffect } from 'react'
import './Asistente.css'
import { portalData } from '../data/portalData'

function Asistente({ onMinimizar }) {
  const [pregunta, setPregunta] = useState('')
  const [mensajes, setMensajes] = useState([])
  const [tickets, setTickets] = useState([])
  const [mostrarTickets, setMostrarTickets] = useState(false)
  const [emailTicket, setEmailTicket] = useState('')
  const messagesEndRef = useRef(null)

  // Cargar tickets y logs al iniciar
  useEffect(() => {
    const ticketsGuardados = localStorage.getItem('cdv_tickets')
    if (ticketsGuardados) {
      setTickets(JSON.parse(ticketsGuardados))
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [mensajes])

  // Guardar búsqueda en registro
  const guardarBusqueda = (query, tienRespuesta, email = null) => {
    const logs = JSON.parse(localStorage.getItem('cdv_search_logs') || '[]')
    logs.push({
      id: Date.now(),
      pregunta: query,
      timestamp: new Date().toISOString(),
      tienRespuesta: tienRespuesta,
      email: email || null
    })
    localStorage.setItem('cdv_search_logs', JSON.stringify(logs))
  }

  // Crear ticket para pregunta sin respuesta
  const crearTicket = (query, email) => {
    const nuevoTicket = {
      id: `TICKET-${Date.now()}`,
      pregunta: query,
      email: email,
      estado: 'Abierto',
      timestamp: new Date().toISOString(),
      fechaLegible: new Date().toLocaleDateString('es-ES') + ' ' + new Date().toLocaleTimeString('es-ES')
    }

    const ticketsActualizados = [...tickets, nuevoTicket]
    setTickets(ticketsActualizados)
    localStorage.setItem('cdv_tickets', JSON.stringify(ticketsActualizados))
    guardarBusqueda(query, false, email)

    return nuevoTicket
  }

  // Normalizar texto para búsqueda
  const normalizarTexto = (texto) => {
    return texto.toLowerCase().trim().replace(/[áéíóú]/g, a => {
      const acentos = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u' }
      return acentos[a] || a
    })
  }

  // Expandir búsqueda con sinónimos
  const expandirTerminos = (palabra) => {
    const sinonimos = {
      'cuesta': ['cuesta', 'costo', 'precio', 'valor', 'tarifa'],
      'costo': ['cuesta', 'costo', 'precio', 'valor', 'tarifa'],
      'precio': ['cuesta', 'costo', 'precio', 'valor', 'tarifa'],
      'implementacion': ['implementacion', 'implementar', 'despliegue', 'deploy'],
      'ia': ['ia', 'inteligencia', 'artificial', 'modelo', 'modelos'],
      'soporte': ['soporte', 'ayuda', 'asistencia', 'support'],
      'gdpr': ['gdpr', 'proteccion', 'datos', 'privacidad', 'seguridad'],
      'plazo': ['plazo', 'tiempo', 'duracion', 'semanas', 'meses'],
      'servicio': ['servicio', 'servicios', 'producto', 'productos', 'solucion'],
      'proceso': ['proceso', 'fases', 'etapas', 'pasos']
    }
    return sinonimos[palabra] || [palabra]
  }

  // Base de datos compilada
  const baseDatos = useMemo(() => {
    const items = []

    portalData.productos.items.forEach(item => {
      items.push({
        tipo: 'Producto/Servicio',
        area: 'productos',
        titulo: item.nombre,
        descripcion: item.descripcion,
        contenido: [...item.detalles, item.duracion].join(' '),
        palabrasClave: item.palabrasClave || [],
        id: item.id
      })
    })

    portalData.pricing.items.forEach(item => {
      items.push({
        tipo: 'Pricing',
        area: 'pricing',
        titulo: item.nombre,
        descripcion: item.descripcion,
        contenido: [item.precio, item.modelo, ...(item.rangos || []), ...(item.niveles || []), ...(item.incluye || [])].filter(Boolean).join(' '),
        palabrasClave: item.palabrasClave || [],
        id: item.id
      })
    })

    portalData.procesoVentas.items.forEach(item => {
      items.push({
        tipo: 'Proceso de Venta',
        area: 'procesoVentas',
        titulo: item.nombre,
        descripcion: item.descripcion,
        contenido: [...item.pasos, item.duracion].join(' '),
        palabrasClave: item.palabrasClave || [],
        id: item.id
      })
    })

    portalData.faq.preguntas.forEach(item => {
      items.push({
        tipo: 'FAQ',
        area: 'faq',
        titulo: item.pregunta,
        descripcion: item.respuesta,
        contenido: item.respuesta,
        palabrasClave: item.palabrasClave || [],
        categoria: item.categoria,
        id: item.id
      })
    })

    return items
  }, [])

  // Búsqueda de respuestas mejorada
  const buscarRespuestas = (query) => {
    const palabrasOriginales = normalizarTexto(query).split(/\s+/).filter(p => p.length > 0)
    
    if (palabrasOriginales.length === 0) return []

    // Expandir términos con sinónimos
    const palabrasExpandidas = new Set()
    palabrasOriginales.forEach(palabra => {
      const terminos = expandirTerminos(palabra)
      terminos.forEach(t => palabrasExpandidas.add(t))
    })

    const resultados = baseDatos
      .filter(item => {
        const texto = normalizarTexto(`${item.titulo} ${item.descripcion} ${item.contenido}`)
        const textoKeywords = item.palabrasClave.map(kw => normalizarTexto(kw)).join(' ')
        const todoTexto = `${texto} ${textoKeywords}`

        // Buscar si alguna palabra expandida está en el contenido
        return Array.from(palabrasExpandidas).some(palabra => {
          return todoTexto.includes(palabra)
        })
      })
      .map(item => {
        let relevancia = 0
        const texto = normalizarTexto(`${item.titulo} ${item.descripcion}`)
        const textoKeywords = item.palabrasClave.map(kw => normalizarTexto(kw)).join(' ')

        // Calcular relevancia basada en coincidencias
        palabrasExpandidas.forEach(palabra => {
          // Búsqueda en título (mayor peso)
          if (normalizarTexto(item.titulo).includes(palabra)) relevancia += 30
          
          // Búsqueda en descripción
          if (texto.includes(palabra)) relevancia += 15
          
          // Búsqueda en palabras clave
          if (textoKeywords.includes(palabra)) relevancia += 25
          
          // Búsqueda en contenido completo
          if (normalizarTexto(item.contenido).includes(palabra)) relevancia += 10
        })

        return { ...item, relevancia }
      })
      .sort((a, b) => b.relevancia - a.relevancia)
      .slice(0, 3)

    return resultados
  }

  const manejarEnvio = (e) => {
    e.preventDefault()
    if (!pregunta.trim()) return

    // Agregar mensaje del usuario
    const nuevoMensaje = { tipo: 'usuario', texto: pregunta }
    setMensajes([...mensajes, nuevoMensaje])

    // Buscar respuestas
    const respuestas = buscarRespuestas(pregunta)

    // Guardar búsqueda en logs
    guardarBusqueda(pregunta, respuestas.length > 0)

    // Agregar respuesta del asistente
    setTimeout(() => {
      setMensajes(prev => [...prev, { 
        tipo: 'asistente', 
        respuestas, 
        query: pregunta,
        tienRespuesta: respuestas.length > 0
      }])
    }, 500)

    setPregunta('')
  }

  const handleCrearTicket = (query) => {
    if (!emailTicket.trim()) {
      alert('Por favor ingresa tu email para crear el ticket')
      return
    }

    const ticket = crearTicket(query, emailTicket)
    
    // Agregar confirmación al chat
    setMensajes(prev => [...prev, { 
      tipo: 'confirmacion-ticket',
      ticketId: ticket.id,
      email: emailTicket
    }])

    setEmailTicket('')
  }

  const handleEjemplo = (texto) => {
    setPregunta(texto)
  }

  // Exportar tickets a JSON
  const exportarTicketsJSON = () => {
    const datosExportar = {
      exportadoEn: new Date().toISOString(),
      totalTickets: tickets.length,
      tickets: tickets
    }
    
    const elemento = document.createElement('a')
    elemento.href = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(datosExportar, null, 2))
    elemento.download = `tickets-${new Date().getTime()}.json`
    document.body.appendChild(elemento)
    elemento.click()
    document.body.removeChild(elemento)
  }

  // Importar tickets desde JSON
  const importarTicketsJSON = (e) => {
    const archivo = e.target.files[0]
    if (!archivo) return

    const lector = new FileReader()
    lector.onload = (evento) => {
      try {
        const datos = JSON.parse(evento.target.result)
        const ticketsImportados = datos.tickets || datos
        
        if (!Array.isArray(ticketsImportados)) {
          alert('Formato JSON inválido')
          return
        }

        setTickets(ticketsImportados)
        localStorage.setItem('cdv_tickets', JSON.stringify(ticketsImportados))
        alert(`✓ Se importaron ${ticketsImportados.length} tickets correctamente`)
      } catch (err) {
        alert('Error al procesar el archivo JSON: ' + err.message)
      }
    }
    lector.readAsText(archivo)
    e.target.value = ''
  }

  return (
    <div className="asistente-overlay" onClick={onMinimizar}>
      <div className="asistente-panel" onClick={(e) => e.stopPropagation()}>
        <div className="asistente-header">
          <div>
            <h2>💬 Asistente de ChatOps</h2>
            <p>Obtén respuestas instantáneas sobre nuestros servicios</p>
          </div>
          <div className="header-actions">
            <button 
              className="btn-tickets-badge"
              onClick={() => setMostrarTickets(!mostrarTickets)}
              title="Ver tickets generados"
            >
              🎫 {tickets.length}
            </button>
            <button className="btn-cerrar-asistente" onClick={onMinimizar}>✕</button>
          </div>
        </div>

        {mostrarTickets ? (
          <div className="panel-tickets">
            <h3>📋 Mis Tickets ({tickets.length})</h3>
            <div className="acciones-tickets">
              <button 
                className="btn-exportar"
                onClick={exportarTicketsJSON}
                title="Exportar reporte de tickets"
              >
                📥 Exportar Reporte
              </button>
              <label className="btn-importar" title="Restaurar tickets desde archivo">
                📤 Restaurar Datos
                <input 
                  type="file" 
                  accept=".json" 
                  onChange={importarTicketsJSON}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
            {tickets.length === 0 ? (
              <p className="sin-tickets">No hay tickets generados aún</p>
            ) : (
              <div className="lista-tickets">
                {tickets.map(ticket => (
                  <div key={ticket.id} className="ticket-item">
                    <div className="ticket-header">
                      <span className="ticket-id">{ticket.id}</span>
                      <span className="ticket-estado">{ticket.estado}</span>
                    </div>
                    <p className="ticket-pregunta">{ticket.pregunta}</p>
                    <div className="ticket-footer">
                      <small className="ticket-email">📧 {ticket.email}</small>
                      <small className="ticket-fecha">{ticket.fechaLegible}</small>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button 
              className="btn-volver"
              onClick={() => setMostrarTickets(false)}
            >
              ← Volver al chat
            </button>
          </div>
        ) : (
          <>
            <div className="chat-messages">
              {mensajes.length === 0 ? (
                <div className="mensaje-bienvenida">
                  <h3>¡Hola! 👋 Bienvenido al Asistente de CDV Consulting</h3>
                  <p>Puedo ayudarte a encontrar información sobre:</p>
                  <ul className="lista-temas">
                    <li>📦 Productos y Servicios</li>
                    <li>💰 Modelos de Pricing</li>
                    <li>🚀 Proceso de Ventas</li>
                    <li>❓ Preguntas Frecuentes</li>
                  </ul>
                  <p className="subtitulo-ejemplos">Prueba con estos ejemplos:</p>
                  <div className="botones-ejemplo">
                    <button className="btn-ejemplo" onClick={() => setPregunta('cuánto cuesta')}>Cuánto cuesta</button>
                    <button className="btn-ejemplo" onClick={() => setPregunta('modelos IA')}>Modelos IA</button>
                    <button className="btn-ejemplo" onClick={() => setPregunta('GDPR')}>GDPR</button>
                    <button className="btn-ejemplo" onClick={() => setPregunta('plazo implementación')}>Plazo implementación</button>
                  </div>
                </div>
              ) : (
                mensajes.map((msg, idx) => (
                  <div key={idx} className={`mensaje ${msg.tipo}`}>
                    {msg.tipo === 'usuario' ? (
                      <div className="mensaje-usuario">
                        <div className="texto-usuario">{msg.texto}</div>
                      </div>
                    ) : msg.tipo === 'confirmacion-ticket' ? (
                      <div className="mensaje-asistente">
                        <div className="confirmacion-ticket">
                          <div className="ticket-success">✓ Ticket creado exitosamente</div>
                          <p className="ticket-info">
                            <strong>ID:</strong> {msg.ticketId}<br/>
                            <strong>Email:</strong> {msg.email}<br/>
                            <strong>Estado:</strong> Abierto
                          </p>
                          <small className="ticket-note">Te contactaremos pronto para resolver tu consulta</small>
                        </div>
                      </div>
                    ) : (
                      <div className="mensaje-asistente">
                        {msg.respuestas && msg.respuestas.length > 0 ? (
                          <div className="respuestas-grupo">
                            <p className="resultado-count">✓ Se encontraron {msg.respuestas.length} resultado(s):</p>
                            {msg.respuestas.map((res, i) => (
                              <div key={res.id} className="respuesta-item">
                                <div className="respuesta-header">
                                  <span className="badge-tipo">{res.tipo}</span>
                                  {res.categoria && <span className="badge-categoria">{res.categoria}</span>}
                                </div>
                                <h4 className="respuesta-titulo">{res.titulo}</h4>
                                <p className="respuesta-texto">{res.descripcion}</p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="sin-resultados-msg">
                            <p>❌ No encontré resultados para "{msg.query}"</p>
                            <small>No te preocupes, puedo crear un ticket para que nuestro equipo te ayude personalmente.</small>
                            <div className="crear-ticket-form">
                              <input
                                type="email"
                                placeholder="Tu email..."
                                value={emailTicket}
                                onChange={(e) => setEmailTicket(e.target.value)}
                                className="input-email-ticket"
                              />
                              <button 
                                className="btn-crear-ticket"
                                onClick={() => handleCrearTicket(msg.query)}
                              >
                                Crear Ticket 🎫
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={manejarEnvio} className="chat-input-form">
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Escribe tu pregunta..."
                  value={pregunta}
                  onChange={(e) => setPregunta(e.target.value)}
                  className="chat-input"
                  autoFocus
                />
                <button type="submit" className="btn-enviar">Enviar</button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default Asistente
