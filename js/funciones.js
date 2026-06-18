// ========== CHATBOT CON 15 PREGUNTAS Y MODAL - EL CENTOLLO ==========

const preguntasRespuestas = [
  {
    id: 1,
    pregunta: "¿Cuáles son los horarios de atención?",
    respuesta: "🕐 <strong>Horarios de atención:</strong><br><br>• <strong>Lunes a Viernes:</strong> 8:00 a.m. - 2:30 p.m.<br>• <strong>Sábados:</strong> 8:00 a.m. - 2:00 p.m.<br>• <strong>Domingos y festivos:</strong> Cerrado<br><br>¡Te esperamos con el mejor producto del mar!",
    modal: false
  },
  {
    id: 2,
    pregunta: "¿Dónde están ubicados?",
    respuesta: "📍 <strong>Nuestra ubicación:</strong><br><br>Colegio Entrenubes - Sede Aníbal Fernández de Soto<br>Bogotá, Colombia<br><br>🗺️ Puedes ver el mapa en la sección de <em>Ubicación</em> o hacer clic en el botón de abajo.",
    modal: true,
    modalTitulo: "📍 Ubicación",
    modalContenido: "<p>Nos encontramos en el <strong>Colegio Entrenubes - Sede Aníbal Fernández de Soto</strong>, en Bogotá, Colombia.</p><p>Es un espacio académico donde desarrollamos este proyecto gastronómico como parte de nuestra formación en el Centro Materiales y Ensayos (CME).</p><p>Para llegar, puedes usar transporte público o privado. La sede está ubicada en una zona accesible de la ciudad.</p>",
    modalBoton: "Ver en Google Maps",
    modalAccion: "https://www.google.com/maps/search/Colegio+Entrenubes+Sede+Aníbal+Fernández+de+Soto+Bogotá"
  },
  {
    id: 3,
    pregunta: "¿Cómo puedo hacer una reserva?",
    respuesta: "🍽️ <strong>Reservas:</strong><br><br>Puedes hacer tu reserva de dos formas:<br><br>1️⃣ Escanea el <strong>código QR</strong> en la sección de Reservas<br>2️⃣ Visítanos directamente en nuestro horario de atención<br><br>¡Te recomendamos reservar con anticipación, especialmente los fines de semana!",
    modal: false
  },
  {
    id: 4,
    pregunta: "¿Cuál es el plato más recomendado?",
    respuesta: "⭐ <strong>Nuestro plato estrella:</strong><br><br>La <strong>Mariscada de crustáceos y centolla rellena</strong> es nuestra especialidad. Incluye centolla viva, conchas finas, gambas frescas y una preparación única con limón, ajo y perejil.<br><br>También recomendamos:<br>• Falsa mousse de centollo<br>• Crema de centolla con crujiente<br>• Spaghetti con carne de centolla",
    modal: false
  },
  {
    id: 5,
    pregunta: "¿Tienen opciones vegetarianas?",
    respuesta: "🥗 <strong>Opciones vegetarianas:</strong><br><br>Aunque somos especialistas en mariscos, contamos con:<br><br>• Ensaladas frescas de la casa<br>• Crema de verduras<br>• Pasta con salsa de tomate casera<br>• Acompañamientos de arroz y vegetales<br><br>Consulta con nuestro personal para más opciones.",
    modal: false
  },
  {
    id: 6,
    pregunta: "¿Cuál es el precio promedio por persona?",
    respuesta: "💰 <strong>Precios aproximados:</strong><br><br>• <strong>Entradas:</strong> $15.000 - $35.000 COP<br>• <strong>Platos principales:</strong> $45.000 - $120.000 COP<br>• <strong>Postres:</strong> $12.000 - $20.000 COP<br>• <strong>Bebidas:</strong> $5.000 - $15.000 COP<br><br>El precio varía según la temporada del producto del mar. ¡Consulta el menú actualizado!",
    modal: false
  },
  {
    id: 7,
    pregunta: "¿Hacen domicilios o delivery?",
    respuesta: "🛵 <strong>Servicio a domicilio:</strong><br><br>¡Sí! Realizamos domicilios en Bogotá y zonas cercanas.<br><br>• <strong>Pedido mínimo:</strong> $50.000 COP<br>• <strong>Tiempo estimado:</strong> 45-60 minutos<br>• <strong>Costo de envío:</strong> Según la zona<br><br>Puedes pedir por WhatsApp al <strong>(57) 316 690 0508</strong> o escanear el QR de contacto.",
    modal: false
  },
  {
    id: 8,
    pregunta: "¿Qué es el centollo?",
    respuesta: "🦀 <strong>El Centollo:</strong><br><br>También conocido como <em>Changuro, Txangurro, Cámara, Araña o Cangrejo velludo</em>. Es un <strong>crustáceo braquiuro</strong> decápodo de la familia Majidae.<br><br>• <strong>Peso:</strong> 500 gr - 4 kg<br>• <strong>Dimensiones:</strong> 12 - 20 cm<br>• <strong>Hábitat:</strong> Fondos rocosos o arenosos a más de 100m de profundidad<br><br>Es considerado un manjar por su carne delicada y sabor único.",
    modal: true,
    modalTitulo: "🦀 Todo sobre el Centollo",
    modalContenido: "<p>El <strong>Centollo</strong> (<em>Maja squinado</em>) es uno de los crustáceos más apreciados de la gastronomía española y mundial.</p><p><strong>Características:</strong></p><ul><li>Caparazón espinoso y rugoso</li><li>Patas largas y delgadas</li><li>Carne dulce y fibrosa</li><li>Temporada óptima: octubre a marzo</li></ul><p><strong>Nombres en otros idiomas:</strong></p><ul><li>🇬🇧 Spinous spider crab</li><li>🇫🇷 Araignée européenne</li></ul><p>En nuestro restaurante lo preparamos de múltiples formas para que disfrutes todo su sabor.</p>",
    modalBoton: "Ver recetas",
    modalAccion: "menu.html"
  },
  {
    id: 9,
    pregunta: "¿Tienen estacionamiento?",
    respuesta: "🚗 <strong>Estacionamiento:</strong><br><br>Sí, contamos con estacionamiento disponible para nuestros clientes.<br><br>• <strong>Capacidad:</strong> 15 vehículos<br>• <strong>Horario:</strong> Mismo horario del restaurante<br>• <strong>Costo:</strong> Gratuito para comensales<br><br>En horas pico recomendamos llegar con anticipación.",
    modal: false
  },
  {
    id: 10,
    pregunta: "¿Aceptan tarjeta de crédito?",
    respuesta: "💳 <strong>Métodos de pago:</strong><br><br>Aceptamos diversas formas de pago:<br><br>• 💳 Tarjetas de crédito (Visa, Mastercard, Amex)<br>• 💳 Tarjetas débito<br>• 💵 Efectivo<br>• 📱 Nequi, Daviplata, PSE<br>• 🏦 Transferencia bancaria<br><br>Para eventos corporativos ofrecemos facturación.",
    modal: false
  },
  {
    id: 11,
    pregunta: "¿Puedo organizar un evento privado?",
    respuesta: "🎉 <strong>Eventos privados:</strong><br><br>¡Por supuesto! Organizamos:<br><br>• Cumpleaños y aniversarios<br>• Eventos corporativos<br>• Reuniones familiares<br>• Cenas románticas<br><br>Capacidad para grupos de hasta 40 personas. Incluye menú personalizado, decoración y atención especial.<br><br>📞 Contáctanos al <strong>(57) 316 690 0508</strong> para cotizar.",
    modal: true,
    modalTitulo: "🎉 Eventos Privados",
    modalContenido: "<p>En <strong>El Centollo</strong> hacemos de tu celebración un momento inolvidable.</p><p><strong>Servicios incluidos:</strong></p><ul><li>Menú personalizado según preferencias</li><li>Decoración temática marina</li><li>Servicio de meseros dedicados</li><li>Audio y ambientación musical</li><li>Fotografía profesional (opcional)</li><li>Pastelería personalizada</li></ul><p><strong>Capacidades:</strong></p><ul><li>Salón principal: hasta 40 personas</li><li>Área privada: hasta 15 personas</li><li>Terraza: hasta 25 personas</li></ul><p>Reserva con al menos <strong>7 días de anticipación</strong> para garantizar disponibilidad.</p>",
    modalBoton: "Solicitar cotización",
    modalAccion: "contacto.html"
  },
  {
    id: 12,
    pregunta: "¿El producto es fresco o congelado?",
    respuesta: "🐟 <strong>Producto 100% fresco:</strong><br><br>Todos nuestros pescados y mariscos son <strong>directos de la lonja</strong>. Trabajamos con proveedores locales que nos entregan el producto diariamente.<br><br>• 🦀 Centollas vivas hasta el momento de preparación<br>• 🦐 Mariscos del día<br>• 🐟 Pescado fresco sin congelar<br><br>¡Desde 1911 trabajando con el mejor producto del mar!",
    modal: false
  },
  {
    id: 13,
    pregunta: "¿Tienen menú para niños?",
    respuesta: "👶 <strong>Menú infantil:</strong><br><br>Sí, contamos con opciones especiales para los más pequeños:<br><br>• Mini empanadas de queso<br>• Calamares fritos (porción pequeña)<br>• Pasta con salsa suave<br>• Nuggets de pescado caseros<br>• Postre: Helado o fruta fresca<br><br>Todas las porciones están adaptadas para niños y a precios especiales.",
    modal: false
  },
  {
    id: 14,
    pregunta: "¿Cómo contacto al servicio al cliente?",
    respuesta: "📞 <strong>Contacto directo:</strong><br><br>• <strong>Teléfono:</strong> (57) 316 690 0508<br>• <strong>Email:</strong> servicioalcliente@tramonti.com.co<br>• <strong>WhatsApp:</strong> Escanea el QR en la sección Contacto<br>• <strong>Redes sociales:</strong> @elcentollo<br><br>Horario de atención telefónica: Lunes a Sábado de 8:00 a.m. a 2:30 p.m.",
    modal: false
  },
  {
    id: 15,
    pregunta: "¿Quiénes crearon esta página web?",
    respuesta: "💻 <strong>Equipo de desarrollo:</strong><br><br>Esta página fue creada como proyecto del <strong>Centro Materiales y Ensayos (CME)</strong> de la I.E.D. Entre Nubes S.O.<br><br>• <strong>Ivan Santiago Mesa Manrrique</strong> - Desarrollador Principal<br>• <strong>Jhonatan De Jesus Hernandez Lopez</strong> - Desarrollador Colaborador<br><br>Instructor: <em>Ing. José Fredy Vargas Martínez</em><br><br>¡Gracias por visitarnos! 🦀",
    modal: true,
    modalTitulo: "💻 Créditos del Proyecto",
    modalContenido: "<p>Este sitio web fue desarrollado como parte del programa de formación del <strong>Centro Materiales y Ensayos (CME)</strong> de la I.E.D. Entre Nubes S.O.</p><p><strong>Desarrolladores:</strong></p><ul><li><strong>Ivan Santiago Mesa Manrrique</strong> - Desarrollador Principal<br>📱 @ivan_mesa_25 | 🎨 @mr.chgt1<br>📧 ivan_mesa_25@elcentollo.com<br>📞 +57 322 837 7670</li></ul><ul><li><strong>Jhonatan De Jesus Hernandez Lopez</strong> - Desarrollador Colaborador<br>📱 @daniel.c554 | 🎨 @Jhonatan18<br>📧 Jhonatan18@elcentollo.com<br>📞 +57 321 917 2136</li></ul><p><strong>Instructor:</strong> Ing. José Fredy Vargas Martínez</p><p><strong>Institución:</strong> I.E.D. Entre Nubes S.O.</p><p>© 2024 El Centollo - Todos los derechos reservados</p>",
    modalBoton: "Ver más detalles",
    modalAccion: "creditos.html"
  }
];

// ========== FUNCIONES DEL CHATBOT ==========
let chatbotAbierto = false;
let primeraVez = true;

function toggleChatbot() {
  const ventana = document.getElementById('chatbot-ventana');
  const notificacion = document.querySelector('.chatbot-btn .notificacion');
  
  chatbotAbierto = !chatbotAbierto;
  
  if (chatbotAbierto) {
    ventana.classList.add('activo');
    if (notificacion) notificacion.style.display = 'none';
    
    if (primeraVez) {
      primeraVez = false;
      setTimeout(() => mostrarMensajeBot(mensajeBienvenida()), 400);
      setTimeout(() => mostrarPreguntasSugeridas(), 800);
    }
  } else {
    ventana.classList.remove('activo');
  }
}

function mensajeBienvenida() {
  const hora = new Date().getHours();
  let saludo = '¡Hola!';
  if (hora < 12) saludo = '¡Buenos días!';
  else if (hora < 18) saludo = '¡Buenas tardes!';
  else saludo = '¡Buenas noches!';
  
  return `${saludo} Soy el asistente virtual de <strong>El Centollo</strong> 🦀<br><br>¿En qué puedo ayudarte hoy? Selecciona una pregunta de la lista o escríbeme directamente.`;
}

function mostrarMensajeBot(texto) {
  const contenedor = document.getElementById('chatbot-mensajes');
  const hora = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  
  const mensaje = document.createElement('div');
  mensaje.className = 'mensaje mensaje-bot';
  mensaje.innerHTML = `${texto}<span class="hora">${hora}</span>`;
  contenedor.appendChild(mensaje);
  contenedor.scrollTop = contenedor.scrollHeight;
}

function mostrarMensajeUsuario(texto) {
  const contenedor = document.getElementById('chatbot-mensajes');
  const hora = new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  
  const mensaje = document.createElement('div');
  mensaje.className = 'mensaje mensaje-usuario';
  mensaje.innerHTML = `${texto}<span class="hora">${hora}</span>`;
  contenedor.appendChild(mensaje);
  contenedor.scrollTop = contenedor.scrollHeight;
}

function mostrarEscribiendo() {
  const contenedor = document.getElementById('chatbot-mensajes');
  const div = document.createElement('div');
  div.className = 'escribiendo';
  div.id = 'escribiendo-indicador';
  div.innerHTML = '<span></span><span></span><span></span>';
  contenedor.appendChild(div);
  contenedor.scrollTop = contenedor.scrollHeight;
}

function ocultarEscribiendo() {
  const indicador = document.getElementById('escribiendo-indicador');
  if (indicador) indicador.remove();
}

function mostrarPreguntasSugeridas() {
  const contenedor = document.getElementById('chatbot-mensajes');
  const div = document.createElement('div');
  div.className = 'preguntas-sugeridas';
  div.id = 'preguntas-activas';
  
  preguntasRespuestas.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'pregunta-chip';
    btn.innerHTML = `<span class="numero">${item.id}</span>${item.pregunta}`;
    btn.onclick = () => responderPregunta(item.id);
    div.appendChild(btn);
  });
  
  contenedor.appendChild(div);
  contenedor.scrollTop = contenedor.scrollHeight;
}

function ocultarPreguntas() {
  const preguntas = document.getElementById('preguntas-activas');
  if (preguntas) preguntas.remove();
}

function responderPregunta(id) {
  const item = preguntasRespuestas.find(p => p.id === id);
  if (!item) return;
  
  ocultarPreguntas();
  mostrarMensajeUsuario(item.pregunta);
  
  mostrarEscribiendo();
  
  setTimeout(() => {
    ocultarEscribiendo();
    mostrarMensajeBot(item.respuesta);
    
    if (item.modal) {
      setTimeout(() => {
        mostrarMensajeBot(`📌 ¿Quieres saber más? <strong style="color:#2e8b57;cursor:pointer;text-decoration:underline;" onclick="abrirModalChat(${item.id})">Haz clic aquí para ver detalles</strong>`);
      }, 300);
    }
    
    setTimeout(() => {
      mostrarMensajeBot('¿Tienes otra pregunta? Puedes seleccionarla de la lista:');
      mostrarPreguntasSugeridas();
    }, 600);
  }, 1200 + Math.random() * 800);
}

// ========== FUNCIONES DEL MODAL ==========
function abrirModalChat(id) {
  const item = preguntasRespuestas.find(p => p.id === id);
  if (!item || !item.modal) return;
  
  const overlay = document.getElementById('modal-overlay');
  const titulo = document.getElementById('modal-titulo');
  const contenido = document.getElementById('modal-contenido');
  const btnPrimario = document.getElementById('modal-btn-primario');
  
  titulo.textContent = item.modalTitulo;
  contenido.innerHTML = item.modalContenido;
  
  if (item.modalBoton && item.modalAccion) {
    btnPrimario.textContent = item.modalBoton;
    btnPrimario.onclick = () => {
      if (item.modalAccion.startsWith('http')) {
        window.open(item.modalAccion, '_blank');
      } else {
        window.location.href = item.modalAccion;
      }
    };
    btnPrimario.style.display = 'inline-block';
  } else {
    btnPrimario.style.display = 'none';
  }
  
  overlay.classList.add('activo');
  document.body.style.overflow = 'hidden';
}

function cerrarModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('activo');
  document.body.style.overflow = '';
}

function clickFueraModal(e) {
  if (e.target.id === 'modal-overlay') {
    cerrarModal();
  }
}

// ========== MODAL DE BIENVENIDA ==========
function mostrarModalBienvenida() {
  const yaMostrado = localStorage.getItem('centollo_bienvenida_visto');
  if (yaMostrado === 'true') return;
  
  const overlay = document.getElementById('modal-bienvenida-overlay');
  if (overlay) {
    overlay.classList.add('activo');
    document.body.style.overflow = 'hidden';
  }
}

function cerrarModalBienvenida() {
  const overlay = document.getElementById('modal-bienvenida-overlay');
  if (overlay) {
    overlay.classList.remove('activo');
    document.body.style.overflow = '';
  }
  localStorage.setItem('centollo_bienvenida_visto', 'true');
}

function cerrarModalBienvenidaYAbrirChat() {
  cerrarModalBienvenida();
  const ventana = document.getElementById('chatbot-ventana');
  const notificacion = document.querySelector('.chatbot-btn .notificacion');
  
  chatbotAbierto = true;
  if (ventana) ventana.classList.add('activo');
  if (notificacion) notificacion.style.display = 'none';
  
  if (primeraVez) {
    primeraVez = false;
    setTimeout(() => mostrarMensajeBot(mensajeBienvenida()), 400);
    setTimeout(() => mostrarPreguntasSugeridas(), 800);
  }
}

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', () => {
  const modalBienvenida = document.getElementById('modal-bienvenida-overlay');
  if (modalBienvenida) {
    setTimeout(() => {
      mostrarModalBienvenida();
    }, 800);
  }
  
  setTimeout(() => {
    const notif = document.querySelector('.chatbot-btn .notificacion');
    if (notif && primeraVez) {
      notif.style.display = 'flex';
    }
  }, 3000);
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal();
      cerrarModalBienvenida();
      if (chatbotAbierto) toggleChatbot();
    }
  });
});