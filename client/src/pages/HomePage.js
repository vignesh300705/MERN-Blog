import React, { useEffect, useState } from 'react';
import { Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import PostForm from '../components/PostForm';
import PostList from '../components/PostList';
import api from '../api';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  // fetch posts
  const fetchPosts = async (q = '') => {
    try {
      setLoading(true);
      const { data } = await api.get(`/posts?q=${encodeURIComponent(q)}`);
      setPosts(data);
    } catch (err) {
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreate = async (payload) => {
    try {
      const { data } = await api.post('/posts', payload);
      setPosts((prev) => [data, ...prev]);
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      const { data } = await api.put(`/posts/${id}`, payload);
      setPosts((prev) => prev.map((p) => (p._id === id ? data : p)));
    } catch (err) {
      console.error('Error updating post:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/posts/${id}`);
      setPosts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error('Error deleting post:', err);
    }
  };

  return (
    <>
      <Row className="mb-3">
        <Col md={10}>
          <Form.Control
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Col>
        <Col md={2}>
          <Button
            variant="primary"
            onClick={() => fetchPosts(query)}
            className="w-100"
          >
            Search
          </Button>
        </Col>
      </Row>

      <PostForm onSubmit={handleCreate} />

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <PostList
          posts={posts}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}
