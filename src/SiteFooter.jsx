import SocialLinks from "./SocialLinks"

const columns = [
  {
    title: "Excursiones",
    links: [
      ["/excursiones", "Todas las excursiones"],
      ["/excursiones/cuesta-del-portezuelo", "Cuesta del Portezuelo"],
      ["/excursiones/cuesta-de-singuil-balcozna", "Cuesta de Singuil y Balcozna"],
      ["/excursiones/vuelta-al-cerro-ancasti", "Vuelta al Cerro Ancasti"],
      ["/excursiones/el-rodeo-virgen", "El Rodeo y la Virgen"],
      ["/excursiones/ruta-del-adobe-fiambala", "Ruta del Adobe y Fiambalá"],
      ["/excursiones/vuelta-oeste-catamarqueno", "Vuelta Oeste Catamarqueño"],
      ["/excursiones/circuito-integral-catamarca", "Circuito integral"],
      ["/excursiones/aventura-puna-catamarquena", "Aventura Puna"],
      ["/excursiones/fiambala-ruta-seismiles-4-dias", "Ruta de los Seismiles"],
    ],
  },
  {
    title: "La Rioja",
    links: [
      ["/la-rioja", "Traslados y excursiones"],
      ["/la-rioja/chilecito-cuesta-de-miranda", "Chilecito y Cuesta de Miranda"],
      ["/la-rioja/paseo-ciudad-costa-riojana", "Ciudad y Costa Riojana"],
      ["/la-rioja/valle-de-la-luna-talampaya", "Valle de la Luna y Talampaya"],
      ["/la-rioja/traslado-aeropuerto-la-rioja", "Traslado aeropuerto"],
    ],
  },
  {
    title: "Planificá tu viaje",
    links: [
      ["/catamarca-1-dia", "Catamarca en 1 día"],
      ["/catamarca-2-dias", "Catamarca en 2 días"],
      ["/catamarca-3-dias-o-mas", "Catamarca en 3 días o más"],
      ["/guia/mejor-epoca-catamarca", "Mejor época para viajar"],
      ["/guia/mejor-epoca-catamarca/catamarca-en-verano", "Catamarca en verano"],
      ["/guia/mejor-epoca-catamarca/catamarca-en-otono", "Catamarca en otoño"],
      ["/guia/mejor-epoca-catamarca/catamarca-en-invierno", "Catamarca en invierno"],
      ["/guia/mejor-epoca-catamarca/catamarca-en-primavera", "Catamarca en primavera"],
    ],
  },
  {
    title: "Guía de Catamarca",
    links: [
      ["/guia", "Guía de Catamarca"],
      ["/guia/san-fernando-del-valle-de-catamarca", "San Fernando del Valle"],
      ["/guia/fiambala", "Fiambalá"],
      ["/guia/campo-de-piedra-pomez", "Campo de Piedra Pómez"],
      ["/guia/antofagasta-de-la-sierra", "Antofagasta de la Sierra"],
      ["/guia/belen-londres", "Belén y Londres"],
      ["/guia/el-rodeo-las-juntas", "El Rodeo y Las Juntas"],
    ],
  },
  {
    title: "Traslados y empresa",
    links: [
      ["/traslados-catamarca", "Traslados en Catamarca"],
      ["/traslado-aeropuerto-catamarca", "Traslado al aeropuerto"],
      ["/traslados-la-rioja", "Traslados La Rioja"],
      ["/combi", "Combi, minibús y colectivo"],
      ["/mineria", "Servicios para minería"],
      ["/reservar", "Reservar"],
      ["/quienes-somos", "Quiénes somos"],
      ["/contacto", "Contacto"],
    ],
  },
]

function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-inner footer-inner-wide">
        <div className="footer-brand">
          <div className="logo footer-logo">
            <span className="logo-mark">MT</span>
            <div><strong>TOURS & TRANSFERS</strong><small>Catamarca, Argentina</small></div>
          </div>
          <p>Descubrí, planificá y viví Catamarca con experiencias y traslados pensados para vos.</p>
          <SocialLinks variant="footer" />
          <address className="footer-contact">
            <a href="tel:+5493834951771">+54 9 3834 95-1771</a>
          <a href="mailto:contacto@mttransfers.com">contacto@mttransfers.com</a>
            <span>Maipú 2293, San Fernando del Valle de Catamarca, Catamarca</span>
          </address>
        </div>
        {columns.map((column) => (
          <nav className="footer-column" key={column.title} aria-label={column.title}>
            <h3>{column.title}</h3>
            {column.links.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© 2026 MT Tours & Transfers · Atención por WhatsApp gestionada por <a href="https://kmagencia.com" target="_blank" rel="noopener" style={{ color: "inherit" }}>KM Soluciones Digitales</a></span>
        <div className="footer-legal-links">
          <a href="/politica-de-privacidad">Política de privacidad</a>
          <a href="/politica-de-cookies">Política de cookies</a>
          <a href="/terminos-y-condiciones">Términos y condiciones</a>
        </div>
        <span>Catamarca, Argentina</span>
      </div>
    </footer>
  )
}

export default SiteFooter
