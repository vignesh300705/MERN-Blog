import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Container, Nav, Navbar } from 'react-bootstrap';
import HomePage from './pages/HomePage';
import PostDetailsPage from './pages/PostDetailsPage';
import AboutPage from './pages/AboutPage';


export default function App() {
return (
    <>
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand as={Link} to="/">MERN Blog</Navbar.Brand>
                <Nav className="ms-auto">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/about">About</Nav.Link>
                </Nav>
            </Container>
        </Navbar>

        <Container className="py-4">
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/posts/:id" element={<PostDetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
        </Routes>
        </Container>
    </>
);
}