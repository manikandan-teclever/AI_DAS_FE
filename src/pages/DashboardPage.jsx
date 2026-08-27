import { useEffect, useState } from 'react'
import { Alert, Card, Col, Row, Statistic, Tag } from 'antd'
import { fetchEvents } from '../api/events.js'
import { fetchHealth } from '../api/health.js'

export default function DashboardPage() {
  const [eventCount, setEventCount] = useState(0)
  const [status, setStatus] = useState('UNKNOWN')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.allSettled([fetchEvents(), fetchHealth()])
      .then(([events, health]) => {
        if (events.status === 'fulfilled') setEventCount(events.value.length)
        if (health.status === 'fulfilled') setStatus(health.value.status)
        const failure = [events, health].find((r) => r.status === 'rejected')
        setError(failure ? failure.reason.message : null)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <Row gutter={[16, 16]}>
      {error && (
        <Col span={24}>
          <Alert type="warning" showIcon message="Backend unreachable" description={error} />
        </Col>
      )}
      <Col xs={24} md={12}>
        <Card>
          <Statistic title="Events" value={eventCount} loading={loading} />
        </Card>
      </Col>
      <Col xs={24} md={12}>
        <Card title="Backend status" loading={loading}>
          <Tag color={status === 'UP' ? 'green' : 'red'}>{status}</Tag>
        </Card>
      </Col>
    </Row>
  )
}
