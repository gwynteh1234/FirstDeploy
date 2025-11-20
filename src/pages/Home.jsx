import React, { useState } from "react";
import { Container, Button, Row, Col, Card, Badge } from "react-bootstrap";

function Home() {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning po";
    else if (hour < 18) return "Good afternoon po";
    else return "Good evening po";
  };

  return (
    <Container className="text-center mt-5">
      <h1>{getGreeting()}!</h1>
      <h2>Welcome to my Portfolio</h2>
      <p className="lead">
        Hi! I'm <span style={{ color: "#0d6efd" }}>Gwyneth Schony</span>, a college student
        who loves tech, design, and learning new things.
      </p>
      <p>
        This site is made with React and Bootstrap. You can check out my projects,
        skills, and what I’ve been working on as a student.
      </p>

      <Button variant="primary" onClick={handleLike}>
        ❤️ Like mo portfolio ko baks
      </Button>
      <Badge bg="secondary" className="ms-2">
        Likes: {likes}
      </Badge>

      <hr className="my-4" />

      <h3>My Sample Projects</h3>
      <Row className="mt-3">
        <Col md={4} sm={12} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>StudyBuddy App</Card.Title>
              <Card.Text>
                A small web app that helps students manage notes and schedules.
              </Card.Text>
              <Badge bg="info" text="dark">HTML</Badge>{" "}
              <Badge bg="info" text="dark">CSS</Badge>{" "}
              <Badge bg="info" text="dark">JavaScript</Badge>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} sm={12} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>Personal Portfolio</Card.Title>
              <Card.Text>
                This website! Made to show my projects and skills using React.
              </Card.Text>
              <Badge bg="info" text="dark">React</Badge>{" "}
              <Badge bg="info" text="dark">Bootstrap</Badge>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} sm={12} className="mb-3">
          <Card>
            <Card.Body>
              <Card.Title>NC II Project</Card.Title>
              <Card.Text>
                Practice project for Computer System Servicing — basic PC setup
                and troubleshooting.
              </Card.Text>
              <Badge bg="info" text="dark">Hardware</Badge>{" "}
              <Badge bg="info" text="dark">CSS NC II</Badge>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
