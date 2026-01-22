import { useEffect, useRef } from 'react'
import { Modal } from 'bootstrap'

export default function CountryModal({ country, onClose }) {
    if (!country) return null


    return (
        <ModalWrapper country={country} onClose={onClose} />
    )
}

function ModalWrapper({ country, onClose }) {
    const modalRef = useRef(null)

    useEffect(() => {
        if (!modalRef.current) return
        const modal = new Modal(modalRef.current)
        modal.show()

        const el = modalRef.current
        const handleHidden = () => {
            onClose && onClose()
        }
        el.addEventListener('hidden.bs.modal', handleHidden)
        return () => {
            el.removeEventListener('hidden.bs.modal', handleHidden)
            modal.hide()
        }
    }, [onClose])

    return (
        <div className="modal fade" id="countryModal" ref={modalRef}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5>🌍 {country.name.common}</h5>
                        <button className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div className="modal-body">
                        <img src={country.flags.png} className="img-fluid mb-4" alt={`${country.name.common} flag`} />
                        
                        <div className="detail-row">
                            <span className="detail-label">🏛️ Capital</span>
                            <span className="detail-value">{country.capital?.[0] || 'N/A'}</span>
                        </div>
                        
                        <div className="detail-row">
                            <span className="detail-label">🌎 Region</span>
                            <span className="detail-value">{country.region}</span>
                        </div>
                        
                        <div className="detail-row">
                            <span className="detail-label">🗺️ Subregion</span>
                            <span className="detail-value">{country.subregion || 'N/A'}</span>
                        </div>
                        
                        <div className="detail-row">
                            <span className="detail-label">👥 Population</span>
                            <span className="detail-value">{country.population.toLocaleString()}</span>
                        </div>
                        
                        <div className="detail-row">
                            <span className="detail-label">🗣️ Languages</span>
                            <span className="detail-value">{Object.values(country.languages || {}).join(', ') || 'N/A'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}