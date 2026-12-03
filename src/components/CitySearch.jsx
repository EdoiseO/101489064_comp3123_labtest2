import { useEffect, useRef, useState } from 'react'
import { Subject } from 'rxjs'
import { searchCities } from '../search.js'
import { region } from '../weather.js'
import Icon from './Icon.jsx'

const idle = { query: '', status: 'idle', cities: [] }

export default function CitySearch({ onSelect }) {
  const [queries] = useState(() => new Subject())
  const [input, setInput] = useState('')
  const [results, setResults] = useState(idle)
  const [expanded, setExpanded] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    const sub = searchCities(queries).subscribe(setResults)
    return () => sub.unsubscribe()
  }, [queries])
  function type(value) {
    setInput(value)
    setExpanded(true)
    queries.next(value)
  }
  function select(city) {
    onSelect(city)
    type('')
    setExpanded(false)
    box.current?.focus()
  }
  const show = expanded && input.trim().length > 1
  return (
    <div
      className="search-area"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          box.current?.focus()
          setExpanded(false)
        }
      }}
    >
      <form
        role="search"
        className="search-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (results.query === input.trim() && results.cities.length)
            select(results.cities[0])
          else setExpanded(true)
        }}
      >
        <Icon name="search" size={20} />
        <input
          ref={box}
          aria-label="Search for a city"
          placeholder="Search for a city…"
          value={input}
          onChange={(e) => type(e.target.value)}
          onFocus={() => setExpanded(true)}
          autoComplete="off"
          spellCheck={false}
        />
        {input && (
          <button
            className="clear"
            type="button"
            aria-label="Clear search"
            onClick={() => {
              type('')
              box.current?.focus()
            }}
          >
            <Icon name="x" size={16} />
          </button>
        )}
      </form>
      {show && (
        <div className="search-panel">
          {results.status === 'loading' && (
            <p role="status">Searching cities…</p>
          )}
          {results.status === 'error' && (
            <p role="alert">
              City search is unavailable. Clear the search and try again.
            </p>
          )}
          {results.status === 'done' && results.cities.length === 0 && (
            <p role="status">No cities found. Try another spelling.</p>
          )}
          {results.cities.length > 0 && (
            <>
              <p className="eyebrow">Choose a city</p>
              <ul>
                {results.cities.map((c) => (
                  <li key={c.id}>
                    <button type="button" onClick={() => select(c)}>
                      <Icon name="pin" size={16} />
                      <span>
                        <strong>{c.name}</strong>
                        <small>{region(c)}</small>
                      </span>
                      <Icon name="arrow" size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  )
}
