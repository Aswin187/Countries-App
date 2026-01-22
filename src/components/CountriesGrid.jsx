import { useState } from 'react'
import { useSelector } from 'react-redux'
import CountryCard from './CountryCard'

const ITEMS_PER_PAGE = 12

export default function CountriesGrid({ setSelected }) {
    const { filtered, status, error } = useSelector(s => s.countries)
    const [currentPage, setCurrentPage] = useState(1)

    // Reset to page 1 when filtered results change
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
    if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(1)
    }

    if (status === 'loading') {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading countries...</p>
            </div>
        )
    }

    if (status === 'failed') {
        return (
            <div className="alert alert-danger" role="alert">
                <strong>⚠️ Oops!</strong> {String(error)}
            </div>
        )
    }

    if (filtered.length === 0) {
        return (
            <div className="text-center py-5">
                <h4 style={{color: 'white'}}>🔍 No countries found</h4>
                <p style={{color: 'rgba(255,255,255,0.8)'}}>Try a different search term</p>
            </div>
        )
    }

    // Pagination logic
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    const currentCountries = filtered.slice(startIndex, endIndex)

    const handlePageChange = (page) => {
        setCurrentPage(page)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const renderPagination = () => {
        if (totalPages <= 1) return null

        const pages = []
        const maxVisiblePages = 5
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1)
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i)
        }

        return (
            <div className="pagination-container">
                <button
                    className="pagination-btn"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    ← Previous
                </button>
                
                {startPage > 1 && (
                    <>
                        <button className="pagination-btn" onClick={() => handlePageChange(1)}>1</button>
                        {startPage > 2 && <span className="pagination-ellipsis">...</span>}
                    </>
                )}
                
                {pages.map(page => (
                    <button
                        key={page}
                        className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                        onClick={() => handlePageChange(page)}
                    >
                        {page}
                    </button>
                ))}
                
                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && <span className="pagination-ellipsis">...</span>}
                        <button className="pagination-btn" onClick={() => handlePageChange(totalPages)}>{totalPages}</button>
                    </>
                )}
                
                <button
                    className="pagination-btn"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    Next →
                </button>
            </div>
        )
    }

    return (
        <>
            <div className="results-info">
                <span className="badge bg-primary">
                    {filtered.length} {filtered.length === 1 ? 'country' : 'countries'} found
                </span>
                <span className="page-info">
                    Showing {startIndex + 1}-{Math.min(endIndex, filtered.length)} of {filtered.length}
                </span>
            </div>
            
            <div className="row g-4 countries-grid">
                {currentCountries.map(c => (
                    <div className="col-md-6 col-lg-4" key={c.cca3}>
                        <CountryCard country={c} onClick={() => setSelected(c)} />
                    </div>
                ))}
            </div>
            
            {renderPagination()}
        </>
    )
}