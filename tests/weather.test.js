import test from 'node:test'
import assert from 'node:assert/strict'
import { firstValueFrom, from, of, throwError, toArray } from 'rxjs'
import { TORONTO, cityUrl, forecastUrl, readJson } from '../src/api.js'
import { searchCities } from '../src/search.js'
import {
  condition,
  temperature,
  localDate,
  compass,
  hourIndex,
  measure,
  tempColor,
} from '../src/weather.js'

test('URLs encode non-English city names and request all three weather sections', () => {
  assert.equal(
    new URL(cityUrl('  São Paulo  ')).searchParams.get('name'),
    'São Paulo'
  )
  const params = new URL(forecastUrl(TORONTO)).searchParams
  for (const key of ['current', 'hourly', 'daily']) assert.ok(params.get(key))
  assert.equal(params.get('timezone'), 'auto')
  assert.equal(params.get('forecast_days'), '5')
})
test('temperature, wind direction, zero and missing readings', () => {
  assert.equal(temperature(-40, 'F'), '-40°')
  assert.equal(temperature(0, 'F'), '32°')
  assert.equal(temperature(null), '—')
  assert.equal(measure(0, ' mm', 1), '0.0 mm')
  assert.equal(compass(359), 'N')
})
test('unknown and severe weather codes remain distinguishable', () => {
  assert.equal(condition(96).label, 'Thunderstorm')
  assert.equal(condition(99).icon, '11')
  assert.equal(condition(null).icon, null)
})
test('city-local day and hour survive conversion in other timezones', () => {
  assert.equal(
    localDate('2026-12-03T00:15', { hour: 'numeric', minute: '2-digit' }),
    '12:15 AM'
  )
  assert.equal(
    hourIndex(['2026-12-02T23:00', '2026-12-03T00:00'], '2026-12-03T00:15'),
    1
  )
})
test('rate limits produce a readable API error', async () => {
  await assert.rejects(readJson({ ok: false, status: 429 }), /busy/)
})
test('city search drops obsolete queries and accepts an empty result', async () => {
  const called = []
  const events = await firstValueFrom(
    searchCities(
      from(['t', 'Tor', 'Tokyo']),
      (q) => {
        called.push(q)
        return of({})
      },
      0
    ).pipe(toArray())
  )
  assert.deepEqual(called, ['Tokyo'])
  assert.deepEqual(events.at(-1), {
    query: 'Tokyo',
    status: 'done',
    cities: [],
  })
})
test('search failure is rendered as state', async () => {
  const events = await firstValueFrom(
    searchCities(of('Paris'), () => throwError(() => Error('offline')), 0).pipe(
      toArray()
    )
  )
  assert.equal(events.at(-1).status, 'error')
})
test('temperature colours run from cold blue to hot red and clamp at the ends', () => {
  assert.equal(tempColor(-40), 'rgb(44, 79, 158)')
  assert.equal(tempColor(10), 'rgb(193, 212, 189)')
  assert.equal(tempColor(50), 'rgb(200, 68, 58)')
})
