import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'


export const fetchCountries = createAsyncThunk(
  'countries/fetchCountries',
  async (_, { rejectWithValue }) => {
    try {
      const fields = [
        'name',
        'capital',
        'flags',
        'region',
        'subregion',
        'population',
        'cca3',
        'languages',
      ].join(',')
      const res = await axios.get(`https://restcountries.com/v3.1/all?fields=${fields}`)
      return res.data
    } catch (err) {
      return rejectWithValue(err?.response?.data || err.message)
    }
  }
)


const countriesSlice = createSlice({
  name: 'countries',
  initialState: {
    list: [],
    filtered: [],
    status: 'idle',
    error: null
  },
  reducers: {
    filterCountries: (state, action) => {
      state.filtered = state.list.filter(c =>
        c.name.common.toLowerCase().includes(action.payload.toLowerCase())
      )
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCountries.pending, s => { s.status = 'loading' })
      .addCase(fetchCountries.fulfilled, (s, a) => {
        s.status = 'succeeded'
        s.list = a.payload
        s.filtered = a.payload
        s.error = null
      })
      .addCase(fetchCountries.rejected, (s, a) => {
        s.status = 'failed'
        s.error = typeof a.payload === 'string' ? a.payload : 'Failed to load countries'
      })
  }
})


export const { filterCountries } = countriesSlice.actions
export default countriesSlice.reducer