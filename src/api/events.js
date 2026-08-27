import { apiClient } from './client.js'

export async function fetchEvents() {
  const { data } = await apiClient.get('/v1/events')
  return data
}

export async function createEvent(event) {
  const { data } = await apiClient.post('/v1/events', event)
  return data
}
