import { useDispatch } from 'react-redux'
import { filterCountries } from '../features/countries/countriesSlice'


export default function SearchBox() {
    const dispatch = useDispatch()


    return (
        <div className="search-wrapper">
            <input
                className="form-control search-box"
                placeholder="🔍 Search countries by name..."
                onChange={e => dispatch(filterCountries(e.target.value))}
            />
        </div>
    )
}