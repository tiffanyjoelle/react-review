import { useState } from 'react'
import { Row, Col, Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'


export default function Menu({ coffees }) {
  

  return (
    <>
      <h2>Menu (Hot)</h2>
      <Row xs={1} sm={2} md={3} lg={4} className="g-3">
        {coffees.map((c) => (
          <Col key={c.id}>
            <Card>
              {c.image && <Card.Img src={c.image} />}
              <Card.Body>
                <Card.Title>{c.title}</Card.Title>
                <Card.Text className="small text-muted">
                  {c.description?.slice(0, 90) || 'A tasty cup.'}
                </Card.Text>
                <div>
                  <Button as={Link} to={`/menu/${c.id}`} variant="outline-secondary" size="sm">
                    Details
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

    </>
  )
}
