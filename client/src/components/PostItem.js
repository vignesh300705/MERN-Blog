import React, { useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PostForm from './PostForm';

export default function PostItem({ post, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  return (
    <Card className="mb-3">
      <Card.Body>
        {editing ? (
          <PostForm
            initial={{ title: post.title, content: post.content, author: post.author }}
            submitLabel="Save"
            onSubmit={(payload) => {
              onUpdate(post._id, payload);
              setEditing(false);
            }}
          />
        ) : (
          <>
            <Card.Title
              as={Link}
              to={`/posts/${post._id}`}
              style={{ textDecoration: 'none', color: 'black' }}
            >
              {post.title}
            </Card.Title>
            <Card.Subtitle className="mb-2 text-muted">
              {post.author || 'Anonymous'} •{' '}
              {new Date(post.createdAt).toLocaleString()}
            </Card.Subtitle>
            <Card.Text>{post.content.substring(0, 100)}...</Card.Text>

            <Button
              variant="warning"
              size="sm"
              className="me-2"
              onClick={() => setEditing(true)}
            >
              Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => onDelete(post._id)}
            >
              Delete
            </Button>
          </>
        )}
      </Card.Body>
    </Card>
  );
}
