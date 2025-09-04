import React, { useState } from 'react';
import { Form, Button, Card } from 'react-bootstrap';

export default function PostForm({ initial = {}, onSubmit, submitLabel = 'Create' }) {
  const [title, setTitle] = useState(initial.title || '');
  const [content, setContent] = useState(initial.content || '');
  const [author, setAuthor] = useState(initial.author || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit({ title, content, author });
    setTitle('');
    setContent('');
    setAuthor('');
  };

  return (
    <Card className="mb-3">
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-2">
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              required
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Content</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your post..."
              required
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Author</Form.Label>
            <Form.Control
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your name"
            />
          </Form.Group>

          <Button type="submit" variant="success">
            {submitLabel}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
