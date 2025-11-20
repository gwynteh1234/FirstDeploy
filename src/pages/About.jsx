import React from 'react';
import { Row, Col, Card, ListGroup } from 'react-bootstrap';

export default function About() {
  return (
    <div>
      <h2>About Me</h2>
      <p>I am a front-end developer learning to create responsive, accessible UI using React and Bootstrap. Below are my skills and interests.</p>

      <Row className="mt-3">
        <Col lg={6} md={12}>
          <Card className="mb-3">
            <Card.Header>Skills</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>React (components, hooks)</ListGroup.Item>
              <ListGroup.Item>HTML & CSS (responsive layouts)</ListGroup.Item>
              <ListGroup.Item>JavaScript </ListGroup.Item>
              <ListGroup.Item>Bootstrap / React-Bootstrap</ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>

        <Col lg={6} md={12}>
          <Card className="mb-3">
            <Card.Header>Interests</Card.Header>
            <Card.Body>
              <Card.Text>
                I enjoy building UIs, learning new front-end patterns, and improving accessibility and responsive design.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
