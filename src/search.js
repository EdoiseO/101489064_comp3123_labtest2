import {
  catchError,
  concat,
  distinctUntilChanged,
  map,
  of,
  switchMap,
  timer,
  timeout,
} from 'rxjs'
import { fromFetch } from 'rxjs/fetch'
import { cityUrl, readJson } from './api.js'

function lookup(query) {
  return fromFetch(cityUrl(query), { selector: readJson }).pipe(timeout(12000))
}

// Unsubscribing also cancels an older fetch when a different city name arrives.
export function searchCities(queries, find = lookup, delay = 300) {
  return queries.pipe(
    map((value) => value.trim()),
    distinctUntilChanged(),
    switchMap((query) =>
      query.length < 2
        ? of({ query, status: 'idle', cities: [] })
        : concat(
            of({ query, status: 'loading', cities: [] }),
            timer(delay).pipe(
              switchMap(() => find(query)),
              map((data) => ({
                query,
                status: 'done',
                cities: data.results || [],
              })),
              catchError(() => of({ query, status: 'error', cities: [] }))
            )
          )
    )
  )
}
