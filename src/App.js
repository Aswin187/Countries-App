import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { fetchCountries } from './features/countries/countriesSlice'
import SearchBox from './components/SearchBox'
import CountriesGrid from './components/CountriesGrid'
import CountryModal from './components/CountryModal'


export default function App() {
  const dispatch = useDispatch()
  const [selected, setSelected] = useState(null)


  useEffect(() => {
    dispatch(fetchCountries())
  }, [dispatch])


  return (
    <div className="container py-5 app-container">
      <div className="app-header">
        <h1><span className="emoji">🌍</span> Countries Explorer</h1>
        <p>Discover amazing facts about countries around the world</p>
      </div>
      <SearchBox />
      <CountriesGrid setSelected={setSelected} />
      <CountryModal country={selected} onClose={() => setSelected(null)} />
    </div>
  )
}