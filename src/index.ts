import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text("Server is running")
})

app.post('/api/v1/signup', (c) => {
  return c.text("hello world")
})

app.post('/api/v1/signin', (c) => {
  return c.text("hello world")
})

app.post('/api/v1/blog', (c) => {
  return c.text("hello hono")
})

app.put('/api/v1/blog', (c) => {
  return c.text("hello hono")
})

app.get('/api/v1/blog/:id', (c) => {
  return c.text("hello hono")
})

export default app