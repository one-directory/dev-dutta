import { Clock, MapPin, Navigation, Phone } from "lucide-react"
import { site, waLink } from "@/lib/site"
import { WhatsAppIcon } from "./icons"

export function Visit() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-h">
      <div className="wrap visit-grid">
        <div className="visit-card" data-reveal>
          <p className="eyebrow">Visit the shop</p>
          <h2 id="visit-h">Find us at <em>Shastri Circle</em></h2>
          <dl className="visit-dl">
            <div>
              <dt><MapPin size={18} aria-hidden="true" /> Address</dt>
              <dd><address>{site.legalName}<br />{site.address.street}, {site.address.town}<br />{site.address.district}, {site.address.state} {site.address.pin}</address></dd>
            </div>
            <div>
              <dt><Clock size={18} aria-hidden="true" /> Opening hours</dt>
              <dd>{site.hours ?? "Please call before you visit and we’ll tell you when the shop is open."}</dd>
            </div>
            <div>
              <dt><Phone size={18} aria-hidden="true" /> Phone</dt>
              <dd className="visit-phones">{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.display}</a>)}</dd>
            </div>
          </dl>
          <div className="visit-act">
            <a className="btn btn-ink" href={site.mapsLink} target="_blank" rel="noopener noreferrer"><Navigation size={17} /> Get directions</a>
            <a className="btn btn-wa" href={waLink("Hello Devadatta, I would like to visit the shop.")} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
          </div>
        </div>
        <div className="visit-map" data-reveal="wipe">
          <iframe title="Map showing Shastri Circle, Sullia" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  )
}
