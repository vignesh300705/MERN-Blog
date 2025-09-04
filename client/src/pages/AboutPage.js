import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

export default function AboutPage() {
  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <h2 className="mb-3 text-primary">About This Blog</h2>
              <p className="lead">
                This is a <strong>MERN blog app</strong> built with React, Express, and MongoDB.
              </p>
              <p>
                It supports <span className="fw-bold">creating</span>, 
                <span className="fw-bold"> editing</span>, 
                <span className="fw-bold"> deleting</span>, and 
                <span className="fw-bold"> viewing</span> posts, 
                with navigation powered by <strong>React Router</strong>.
              </p>
              <p className="text-muted">
                Designed with <strong>React Bootstrap</strong> for clean UI components.
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
