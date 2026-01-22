export default function CountryCard({ country, onClick }) {
    return (
        <div className="card country-card" onClick={onClick}>
            <img src={country.flags.png} className="card-img-top" alt={`${country.name.common} flag`} />
            <div className="card-body">
                <h6>{country.name.common}</h6>
                <p><strong>🏛️ Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
                <p><strong>👥 Population:</strong> {country.population.toLocaleString()}</p>
                <p><strong>🌎 Region:</strong> {country.region}</p>
            </div>
        </div>
    )
}