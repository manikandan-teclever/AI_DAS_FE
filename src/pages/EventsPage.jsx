import { useCallback, useEffect, useState } from 'react'
import { App, Button, Card, Form, Input, Space, Table } from 'antd'
import { createEvent, fetchEvents } from '../api/events.js'

const columns = [
  { title: 'ID', dataIndex: 'id', width: 100 },
  { title: 'Type', dataIndex: 'type', width: 200 },
  { title: 'Payload', dataIndex: 'payload' },
  { title: 'Created at', dataIndex: 'createdAt', width: 240 },
]

export default function EventsPage() {
  const { message } = App.useApp()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form] = Form.useForm()

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setEvents(await fetchEvents())
    } catch (error) {
      message.error(error.message)
    } finally {
      setLoading(false)
    }
  }, [message])

  useEffect(() => {
    load()
  }, [load])

  const onFinish = async (values) => {
    setSubmitting(true)
    try {
      await createEvent(values)
      message.success('Event published')
      form.resetFields()
      await load()
    } catch (error) {
      message.error(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
      <Card title="Publish event">
        <Form form={form} layout="inline" onFinish={onFinish}>
          <Form.Item name="type" rules={[{ required: true, message: 'Type is required' }]}>
            <Input placeholder="Type" />
          </Form.Item>
          <Form.Item name="payload" rules={[{ required: true, message: 'Payload is required' }]}>
            <Input placeholder="Payload" style={{ width: 320 }} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={submitting}>
              Publish
            </Button>
          </Form.Item>
        </Form>
      </Card>
      <Card title="Events" extra={<Button onClick={load}>Refresh</Button>}>
        <Table rowKey="id" columns={columns} dataSource={events} loading={loading} />
      </Card>
    </Space>
  )
}
