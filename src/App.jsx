import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { useEffect } from "react"

import { Routes, Route, useLocation } from "react-router-dom"
import "./App.css"
import piedraPomez from "./assets/piedra-pomez.jpg"
import fiambala from "./assets/fiambala.jpg"
import cuestaPortezuelo from "./assets/cuesta-portezuelo.jpg"
import vueltaCerroAncasti from "./assets/vuelta-cerro-ancasti.jpg"
import shincal from "./assets/shincal.jpg"
import rutaSeismiles from "./assets/ruta-seismiles.jpg"
import Excursiones from "./pages/Excursiones"
import CircuitoIntegralCatamarca from "./pages/CircuitoIntegralCatamarca"
import CuestaPortezuelo from "./pages/CuestaPortezuelo"
import CuestaSinguil from "./pages/CuestaSinguil"
import VueltaCerroAncasti from "./pages/VueltaCerroAncasti"
import RutaAdobe from "./pages/RutaAdobe"
import ElRodeoVirgen from "./pages/ElRodeoVirgen"
import VueltaOeste from "./pages/VueltaOeste"
import AventuraPuna from "./pages/AventuraPuna"
import FiambalaSeismiles from "./pages/FiambalaSeismiles"
import Catamarca1Dia from "./pages/Catamarca1Dia"
import Catamarca2Dias from "./pages/Catamarca2Dias"
import Catamarca3DiasOMas from "./pages/Catamarca3DiasOMas"
import MejorEpocaCatamarca from "./pages/MejorEpocaCatamarca"
import GuiaCatamarca from "./pages/GuiaCatamarca"
import CatamarcaEnOtono from "./pages/CatamarcaEnOtono"
import CatamarcaEnInvierno from "./pages/CatamarcaEnInvierno"
import CatamarcaEnPrimavera from "./pages/CatamarcaEnPrimavera"
import CatamarcaEnVerano from "./pages/CatamarcaEnVerano"
import GuiaFiambala from "./pages/GuiaFiambala";
import GuiaAntofagasta from "./pages/GuiaAntofagasta";
import GuiaCampoPomez from "./pages/GuiaCampoPomez";
import GuiaBelenLondres from "./pages/GuiaBelenLondres";
import GuiaElRodeoLasJuntas from "./pages/GuiaElRodeoLasJuntas";
import GuiaCapitalCatamarca from "./pages/GuiaCapitalCatamarca";
import TrasladosCatamarca from "./pages/TrasladosCatamarca";
import TrasladoAeropuertoCatamarca from "./pages/TrasladoAeropuertoCatamarca";
import LaRioja from "./pages/LaRioja";
import ChilecitoCuestaMiranda from "./pages/ChilecitoCuestaMiranda";
import CiudadCostaRiojana from "./pages/CiudadCostaRiojana";
import ValleLunaTalampaya from "./pages/ValleLunaTalampaya";
import TrasladoAeropuertoLaRioja from "./pages/TrasladoAeropuertoLaRioja";
import Reservar from "./pages/Reservar";
import TrasladosLaRioja from "./pages/TrasladosLaRioja";
import CombiMinibus from "./pages/CombiMinibus";
import ServiciosMineria from "./pages/ServiciosMineria";
import QuienesSomos from "./pages/QuienesSomos";
import Contacto from "./pages/Contacto";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";
import PoliticaCookies from "./pages/PoliticaCookies";
import TerminosCondiciones from "./pages/TerminosCondiciones";

const homeFaq = [
  ["¿Qué necesitás para tu viaje?", "Podés elegir excursiones, traslados, itinerarios o una atención personalizada según los lugares que quieras conocer en Catamarca."],
  ["¿Cuántos días tenés para descubrir Catamarca?", "Con un día podés conocer una zona puntual; con dos o más días podés combinar paisajes, pueblos y experiencias de distintas regiones."]
]

function App() {

  const location = useLocation()


  useEffect(() => {

    if (location.pathname !== "/") return

    const title =
      "Excursiones y Traslados en Catamarca | MT Tours & Transfers"

    const description =
      "Descubrí Catamarca con excursiones, transfers, itinerarios y una guía para planificar tu viaje. Experiencias y traslados en Catamarca."

    const canonicalUrl =
      "https://mttransfers.com/"

    // TITLE
    document.title = title

    // META DESCRIPTION
    let metaDescription = document.querySelector(
      'meta[name="description"]'
    )

    if (!metaDescription) {
      metaDescription = document.createElement("meta")
      metaDescription.name = "description"
      document.head.appendChild(metaDescription)
    }

    metaDescription.content = description

    // CANONICAL
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    )

    if (!canonical) {
      canonical = document.createElement("link")
      canonical.rel = "canonical"
      document.head.appendChild(canonical)
    }

    canonical.href = canonicalUrl

    // OPEN GRAPH
    const setOpenGraph = (property, content) => {
      let meta = document.querySelector(
        `meta[property="${property}"]`
      )

      if (!meta) {
        meta = document.createElement("meta")
        meta.setAttribute("property", property)
        document.head.appendChild(meta)
      }

      meta.setAttribute("content", content)
    }

    setOpenGraph("og:title", title)
    setOpenGraph("og:description", description)
    setOpenGraph("og:url", canonicalUrl)
    setOpenGraph("og:type", "website")

  }, [location.pathname])

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="site">
      <SiteHeader />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: homeFaq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer }
        }))
      })}</script>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="eyebrow">CATAMARCA TE ESPERA</span>

            <h1>
              Descubrí Catamarca
              <span>a tu manera.</span>
            </h1>

            <p>
              Todo lo que necesitás para descubrir, planificar y vivir
              Catamarca.
            </p>

            <div className="hero-actions">
              <a href="#planifica" className="button button-primary">
                Planificá tu viaje
              </a>

              <a
  href="/excursiones"
  target="_blank"
  rel="noopener noreferrer"
  className="button button-secondary"
>
  Ver excursiones
</a>

              <a
                href="/reservar"
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                Reservar
              </a>

              <a
                href="/traslados-la-rioja"
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >
                Traslados La Rioja
              </a>
            </div>

            <div className="hero-benefits">
              <span>✓ Experiencias locales</span>
              <span>✓ Tours privados</span>
              <span>✓ Transfers</span>
              <span>✓ Atención personalizada</span>
            </div>
          </div>
        </section>

<section className="journey-start" id="planifica">

  <div className="section-heading">
    <span className="section-kicker">EMPEZÁ POR ACÁ</span>

    <h2>¿Qué necesitás para tu viaje?</h2>

    <p>
      Para organizar tu viaje podés elegir excursiones, traslados, itinerarios o atención personalizada según los lugares que quieras conocer y el tiempo disponible.
    </p>
  </div>

  <div className="journey-grid">

    {/* EXCURSIONES */}
    <article className="journey-card">
      <div className="journey-icon">🧭</div>

      <h3>Quiero hacer excursiones</h3>

      <p>
        Quiero conocer los principales paisajes, pueblos y experiencias
        de Catamarca con una excursión organizada y adaptada al tiempo disponible.
      </p>

      <a
        href="/excursiones"
        target="_blank"
        rel="noopener noreferrer"
      >
        Ver excursiones →
      </a>
    </article>


    {/* ORGANIZAR POR DÍAS */}
    <article className="journey-card">
      <div className="journey-icon">🗓️</div>

      <h3>Quiero organizar mi viaje</h3>

      <p>
        Tengo uno o varios días y quiero saber cómo aprovechar mejor
        mi estadía en Catamarca combinando destinos cercanos y recorridos de distintas regiones.
      </p>

      <a href="#dias">
        Elegir por cantidad de días →
      </a>
    </article>


    {/* TRANSFERS */}
    <article className="journey-card">
      <div className="journey-icon">🚘</div>

      <h3>Necesito un transfer</h3>

      <p>
        Necesito trasladarme desde el aeropuerto, el hotel o entre distintos destinos de Catamarca
        con un servicio privado y coordinado.
      </p>

      <a
  href="/traslados-catamarca"
  target="_blank"
  rel="noopener noreferrer"
>
  Ver traslados →
</a>
    </article>

  </div>

</section>



<section className="experiences-section" id="experiencias">

  <div className="section-heading">
    <span className="section-kicker">EXPERIENCIAS IMPERDIBLES</span>

    <h2>Viví algunos de los lugares más increíbles de Catamarca</h2>

    <p>
      Naturaleza, historia y paisajes únicos en experiencias pensadas
      para descubrir Catamarca a tu manera.
    </p>
  </div>

  <div className="experiences-grid">

   <article className="experience-card">
  <div className="experience-image">
    <img
      src={piedraPomez}
      alt="Aventura en la Puna Catamarqueña y Campo de Piedra Pómez"
      width="1290"
      height="860"
      loading="lazy"
    />

    <span className="experience-badge">
      PUNA CATAMARQUEÑA
    </span>
  </div>

  <div className="experience-content">
    <h3>Aventura en la Puna</h3>

    <p>
      Cuatro días para descubrir Antofagasta de la Sierra,
      Salar de Antofalla, Volcán Galán, lagunas de altura
      y el increíble Campo de Piedra Pómez.
    </p>

    <div className="experience-meta">
      <span>◷ 4 días · 3 noches</span>
      <span>🚙 Travesías 4x4</span>
    </div>

    <a
      href="/excursiones/aventura-puna-catamarquena"
      target="_blank"
      rel="noopener noreferrer"
    >
      Ver experiencia →
    </a>
  </div>
</article>

{/* FIAMBALÁ + RUTA DE LOS SEISMILES */}
<article className="experience-card">

  <div className="experience-image">

    <img
      src={rutaSeismiles}
      alt="Fiambalá y Ruta de los Seismiles desde Catamarca Capital"
      width="1024"
      height="573"
      loading="lazy"
    />

    <span className="experience-badge">
      CORDILLERA · 4 DÍAS
    </span>

  </div>

  <div className="experience-content">

    <h3>
      Fiambalá + Ruta de los Seismiles
    </h3>

    <p>
      Cuatro días por el oeste catamarqueño entre Ruta del Adobe,
      Dunas de Tatón, Termas de Fiambalá, lagunas altoandinas
      y el espectacular Balcón del Pissis.
    </p>

    <div className="experience-meta">
      <span>◷ 4 días · 3 noches</span>
      <span>🚙 Alta montaña · 4x4</span>
    </div>

    <a
      href="/excursiones/fiambala-ruta-seismiles-4-dias"
      target="_blank"
      rel="noopener noreferrer"
    >
      Ver experiencia →
    </a>

  </div>

</article>


    <article className="experience-card">
      <div className="experience-image">
        <img
          src={fiambala}
          alt="Termas de Fiambalá en Catamarca"
          width="2048"
          height="1371"
          loading="lazy"
        />
        <span className="experience-tag">FIAMBALÁ</span>
      </div>

      <div className="experience-content">
        <h3>Fiambalá + Termas</h3>

        <p>
          Paisajes cordilleranos, tranquilidad y aguas termales
          en uno de los destinos más especiales de Catamarca.
        </p>

        <div className="experience-meta">
          <span>⏱ Día completo</span>
          <span>♨️ Termas</span>
        </div>

        <a
  href="/excursiones/ruta-del-adobe-fiambala"
  target="_blank"
  rel="noopener noreferrer"
>
  Ver experiencia →
</a>
      </div>
    </article>

    {/* CUESTA DEL PORTEZUELO */}
<article className="experience-card">

  <div className="experience-image">
    <img
      src={cuestaPortezuelo}
      alt="Cuesta del Portezuelo desde San Fernando del Valle de Catamarca"
      width="960"
      height="720"
      loading="lazy"
    />

    <span className="experience-badge">
      CATAMARCA CAPITAL
    </span>
  </div>

  <div className="experience-content">

    <h3>Cuesta del Portezuelo</h3>

    <p>
      Una de las postales más emblemáticas de Catamarca.
      Ascendé la famosa cuesta y disfrutá de increíbles vistas
      panorámicas desde sus miradores.
    </p>

    <div className="experience-meta">
      <span>📍 Desde Catamarca Capital</span>
      <span>🏔️ Sierras · Miradores</span>
    </div>

    <a
      href="/excursiones/cuesta-del-portezuelo"
      target="_blank"
      rel="noopener noreferrer"
    >
      Ver experiencia →
    </a>

  </div>

</article>


{/* VUELTA AL CERRO ANCASTI */}
<article className="experience-card">

  <div className="experience-image">
    <img
      src={vueltaCerroAncasti}
      alt="Vuelta al Cerro Ancasti desde San Fernando del Valle de Catamarca"
      width="596"
      height="335"
      loading="lazy"
    />

    <span className="experience-badge">
      SIERRA DE ANCASTI
    </span>
  </div>

  <div className="experience-content">

    <h3>Vuelta al Cerro Ancasti</h3>

    <p>
      Un gran circuito por las sierras catamarqueñas atravesando
      la Cuesta del Portezuelo, la Sierra de Ancasti,
      Guayamba y algunos de los paisajes más atractivos del este.
    </p>

    <div className="experience-meta">
      <span>🚘 Circuito panorámico</span>
      <span>🏔️ Sierras · Naturaleza</span>
    </div>

    <a
      href="/excursiones/vuelta-al-cerro-ancasti"
      target="_blank"
      rel="noopener noreferrer"
    >
      Ver experiencia →
    </a>

  </div>

</article>


    <article className="experience-card">
      <div className="experience-image">
        <img
          src={shincal}
          alt="Shincal de Quimivil en Londres Catamarca"
          width="2048"
          height="1536"
          loading="lazy"
        />
        <span className="experience-tag">LONDRES</span>
      </div>

      <div className="experience-content">
        <h3>Shincal de Quimivil</h3>

        <p>
          Historia y cultura inca en uno de los sitios arqueológicos
          más importantes de Argentina.
        </p>

        <div className="experience-meta">
          <span>⏱ Medio día</span>
          <span>🏛 Cultura</span>
        </div>

       <a
  href="/excursiones/vuelta-oeste-catamarqueno"
  target="_blank"
  rel="noopener noreferrer"
>
  Ver experiencia →
</a>
      </div>
    </article>


  </div>

  <div className="experiences-footer">
    <a
  href="/excursiones"
  target="_blank"
  rel="noopener noreferrer"
  className="all-experiences-button"
>
  Ver todas las experiencias →
</a>
  </div>

</section>


<section className="days-section" id="dias">
  <div className="section-heading">
    <span className="section-kicker">ARMÁ TU EXPERIENCIA</span>

    <h2>¿Cuántos días tenés para descubrir Catamarca?</h2>

    <p>
      Según tengas uno, dos o más días, podés combinar paisajes, pueblos y experiencias de distintas regiones de Catamarca con una propuesta adaptada a tu viaje.
    </p>
  </div>

  <div className="days-grid">

    <a
  href="/catamarca-1-dia"
  target="_blank"
  rel="noopener noreferrer"
  className="day-card"
>
      <span className="day-number">1</span>
      <strong>DÍA</strong>
      <p>Un día alcanza para conocer una primera experiencia de Catamarca con un circuito cercano, paisajes destacados y traslados coordinados.</p>
      <span className="day-link">Ver itinerario →</span>
    </a>

    <a
  href="/catamarca-2-dias"
  target="_blank"
  rel="noopener noreferrer"
  className="day-card"
>
  <span className="day-number">2</span>
  <strong>DÍAS</strong>
  <p>Dos días permiten combinar naturaleza, cultura y algunos de los grandes paisajes de Catamarca en un itinerario equilibrado.</p>
  <span className="day-link">Ver itinerario →</span>
</a>

<a
  href="/catamarca-3-dias-o-mas"
  target="_blank"
  rel="noopener noreferrer"
  className="day-card day-card-featured"
>
  <span className="recommended">RECOMENDADO</span>
  <span className="day-number">3+</span>
  <strong>DÍAS O MÁS</strong>
  <p>Tres días o más permiten descubrir Catamarca con una propuesta completa, sumando pueblos, paisajes y excursiones de distintas regiones.</p>
  <span className="day-link">Planificar mi viaje →</span>
</a>

    
  </div>
</section>


<section className="mt-service-section" id="transfers">
  <div className="mt-service-inner">

    <div className="mt-service-content">
      <span className="section-kicker service-kicker">
        TOURS + TRANSFERS
      </span>

      <h2>
        Tu viaje no empieza en la excursión.
        <span> Empieza cuando llegás.</span>
      </h2>

      <p>
        Podemos acompañarte desde tu llegada a Catamarca y ayudarte
        a organizar traslados, excursiones y recorridos privados.
      </p>

      <div className="mt-service-list">
        <span>✈️ Recepción en aeropuerto</span>
        <span>🏨 Traslado al alojamiento</span>
        <span>🚘 Excursiones privadas</span>
        <span>🗺️ Recorridos personalizados</span>
        <span>🔄 Traslado de regreso</span>
      </div>

    <a
  href="/traslados-catamarca"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-service-button"
>
  Ver servicios de traslados →
</a>
    </div>

    <div className="mt-service-quote">
      <p>
        Vos disfrutá Catamarca.
        <strong> Nosotros nos ocupamos del camino.</strong>
      </p>
    </div>

  </div>
</section>



<section className="guide-section" id="guia-catamarca">

  <div className="section-heading">
    <span className="section-kicker">GUÍA DE CATAMARCA</span>

    <h2>Información para entender y preparar mejor tu viaje</h2>

    <p>
      Clima, destinos, altura y consejos prácticos para planificar tu recorrido
      por Catamarca antes de salir.
    </p>
  </div>

  <div className="guide-grid">

    <article className="guide-card">
      <span className="guide-icon">🌡️</span>

      <h3>Mejor época para viajar</h3>

      <p>
        Conocé cómo cambia Catamarca durante el año, qué zonas conviene visitar
        en cada temporada y qué tener en cuenta antes de elegir la fecha.
      </p>

      <a
        href="/guia/mejor-epoca-catamarca"
        target="_blank"
        rel="noopener noreferrer"
      >
        Ver mejor época →
      </a>
    </article>


    <article className="guide-card">
      <span className="guide-icon">🏔️</span>

      <h3>Puna y altura</h3>

      <p>
        Información para entender las grandes alturas de Catamarca, cómo
        prepararte para recorrer la Puna y qué cuidados considerar durante el viaje.
      </p>

      <a
        href="/guia#puna"
        target="_blank"
        rel="noopener noreferrer"
      >
        Conocer la Puna →
      </a>
    </article>


    <article className="guide-card">
      <span className="guide-icon">📍</span>

      <h3>Destinos de Catamarca</h3>

      <p>
        Descubrí las distintas regiones, pueblos y paisajes de la provincia
        para decidir qué lugares incluir en tu recorrido.
      </p>

      <a
        href="/guia#destinos"
        target="_blank"
        rel="noopener noreferrer"
      >
        Explorar destinos →
      </a>
    </article>

  </div>


  <div className="guide-footer">

    <a
      href="/guia"
      target="_blank"
      rel="noopener noreferrer"
      className="guide-button"
    >
      Ver toda la Guía de Catamarca →
    </a>

  </div>

</section>

<section className="final-cta" id="contacto">
  <div className="final-cta-content">
    <span className="section-kicker final-kicker">TU VIAJE EMPIEZA ACÁ</span>

    <h2>¿Listo para descubrir Catamarca?</h2>

    <p>
      Contanos cuántos días tenés, qué lugares querés conocer y desde dónde
      empezás tu viaje. Te ayudamos a organizar una experiencia a tu medida.
    </p>

    <a
      href="https://wa.me/5493834951771?text=Hola%2C%20quisiera%20planificar%20mi%20viaje%20por%20Catamarca."
      target="_blank"
      rel="noreferrer"
      className="final-cta-button"
    >
      💬 Planificar mi viaje por WhatsApp
    </a>

    <span className="final-note">
      Atención personalizada · Consulta sin compromiso
    </span>
    <address className="final-contact">
      <a href="tel:+5493834951771">+54 9 3834 95-1771</a>
      <a href="mailto:contacto@mttransfers.com">contacto@mttransfers.com</a>
    </address>
  </div>
</section>

      </main>

<SiteFooter />
    </div>
        }
      />

      <Route
        path="/excursiones"
        element={<Excursiones />}
      />

      <Route
        path="/excursiones/circuito-integral-catamarca"
        element={<CircuitoIntegralCatamarca />}
      />

      <Route
  path="/excursiones/cuesta-del-portezuelo"
  element={<CuestaPortezuelo />}
/>

<Route
  path="/excursiones/cuesta-de-singuil-balcozna"
  element={<CuestaSinguil />}
/>

<Route
  path="/excursiones/vuelta-al-cerro-ancasti"
  element={<VueltaCerroAncasti />}
/>

<Route
  path="/excursiones/ruta-del-adobe-fiambala"
  element={<RutaAdobe />}
/>

<Route
  path="/excursiones/el-rodeo-virgen"
  element={<ElRodeoVirgen />}
/>

<Route
  path="/excursiones/vuelta-oeste-catamarqueno"
  element={<VueltaOeste />}
/>

<Route
  path="/excursiones/aventura-puna-catamarquena"
  element={<AventuraPuna />}
/>

<Route
  path="/excursiones/fiambala-ruta-seismiles-4-dias"
  element={<FiambalaSeismiles />}
/>

<Route path="/catamarca-1-dia" element={<Catamarca1Dia />} />

<Route path="/catamarca-2-dias" element={<Catamarca2Dias />} />

<Route
  path="/catamarca-3-dias-o-mas"
  element={<Catamarca3DiasOMas />}
/>

<Route
  path="/guia/mejor-epoca-catamarca"
  element={<MejorEpocaCatamarca />}
/>

<Route
  path="/guia/mejor-epoca-catamarca/catamarca-en-otono"
  element={<CatamarcaEnOtono />}
/>

<Route
  path="/guia/mejor-epoca-catamarca/catamarca-en-invierno"
  element={<CatamarcaEnInvierno />}
/>

<Route
  path="/guia/mejor-epoca-catamarca/catamarca-en-primavera"
  element={<CatamarcaEnPrimavera />}
/>

<Route
  path="/guia/mejor-epoca-catamarca/catamarca-en-verano"
  element={<CatamarcaEnVerano />}
/>

<Route path="/guia" element={<GuiaCatamarca />} />

<Route path="/guia/fiambala" element={<GuiaFiambala />} />

<Route
  path="/guia/antofagasta-de-la-sierra"
  element={<GuiaAntofagasta />}
/>

<Route
  path="/guia/campo-de-piedra-pomez"
  element={<GuiaCampoPomez />}
/>
<Route
  path="/guia/belen-londres"
  element={<GuiaBelenLondres />}
/>
<Route
  path="/guia/el-rodeo-las-juntas"
  element={<GuiaElRodeoLasJuntas />}
/>
<Route
  path="/guia/san-fernando-del-valle-de-catamarca"
  element={<GuiaCapitalCatamarca />}
/>

<Route
  path="/traslados-catamarca"
  element={<TrasladosCatamarca />}
/>

<Route
  path="/traslado-aeropuerto-catamarca"
  element={<TrasladoAeropuertoCatamarca />}
/>

<Route path="/la-rioja" element={<LaRioja />} />

<Route
  path="/la-rioja/chilecito-cuesta-de-miranda"
  element={<ChilecitoCuestaMiranda />}
/>

<Route
  path="/la-rioja/paseo-ciudad-costa-riojana"
  element={<CiudadCostaRiojana />}
/>

<Route
  path="/la-rioja/valle-de-la-luna-talampaya"
  element={<ValleLunaTalampaya />}
/>

<Route
  path="/la-rioja/traslado-aeropuerto-la-rioja"
  element={<TrasladoAeropuertoLaRioja />}
/>

<Route
  path="/reservar"
  element={<Reservar />}
/>

<Route
  path="/traslados-la-rioja"
  element={<TrasladosLaRioja />}
/>

<Route
  path="/combi"
  element={<CombiMinibus />}
/>

<Route
  path="/mineria"
  element={<ServiciosMineria />}
/>

<Route
  path="/quienes-somos"
  element={<QuienesSomos />}
/>

<Route
  path="/contacto"
  element={<Contacto />}
/>


<Route
  path="/politica-de-privacidad"
  element={<PoliticaPrivacidad />}
/>

<Route
  path="/politica-de-cookies"
  element={<PoliticaCookies />}
/>

<Route
  path="/terminos-y-condiciones"
  element={<TerminosCondiciones />}
/>

<Route
  path="*"
  element={
    <main style={{ padding: "6rem 1.5rem", textAlign: "center" }}>
      <h1>Página no encontrada</h1>
      <p>La página que buscás no existe o cambió de lugar.</p>
      <p>
        <a href="/">Volver al inicio</a> · <a href="/excursiones">Ver excursiones</a> ·{" "}
        <a href="/traslados-catamarca">Traslados en Catamarca</a>
      </p>
    </main>
  }
/>

</Routes>


  
  )
}

export default App
