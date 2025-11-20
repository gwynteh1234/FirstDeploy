import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'success' | 'error'

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }
    
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <div>
      <h2>Contact Me</h2>
      <p>Use this form to send a mock message (no real email will be sent).</p>

      {status === 'success' && <Alert variant="success">Message sent (kunyare ngani). thankerd!!</Alert>}
      {status === 'error' && <Alert variant="danger">laganan mo muna ngani.</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="name">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control name="email" value={form.email} onChange={handleChange} type="email" placeholder="Your email" />
        </Form.Group>

        <Form.Group className="mb-3" controlId="message">
          <Form.Label>Message</Form.Label>
          <Form.Control name="message" as="textarea" rows={4} value={form.message} onChange={handleChange} placeholder="Write a message..." />
        </Form.Group>

        <Button type="submit">Send (kunyare)</Button>
      </Form>
    </div>
  );
}
