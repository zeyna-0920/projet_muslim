
import React from 'react';
import { Container, Form, Button, Card, InputGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, BookOpen } from 'lucide-react';

function Inscription () {

    return (
        <>
        <Container className="d-flex align-items-center justify-content-center py-5" style={{ minHeight: '80vh' }}>
      <Card className="p-4 shadow-sm border-0" style={{ maxWidth: '450px', width: '100%', borderRadius: '20px', backgroundColor: '#fcfbf7' }}>
        <Card.Body className="text-center">
          <div className="mb-3 d-inline-block p-3 rounded-circle" style={{ backgroundColor: '#1a472a', color: 'white' }}>
            <BookOpen size={32} />
          </div>
          <h2 className="fw-bold" style={{ color: '#1a472a' }}>Inscription</h2>
          <p className="text-muted small mb-4">Créez votre compte pour accéder au contenu</p>

          <Form>
            <Form.Group className="mb-3 text-start">
              <Form.Label className="small fw-bold">Nom complet</Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-white border-end-0"><User size={18} className="text-muted"/></InputGroup.Text>
                <Form.Control type="text" placeholder="Votre nom" className="border-start-0 ps-0" />
              </InputGroup>
            </Form.Group>

            <Form.Group className="mb-3 text-start">
              <Form.Label className="small fw-bold">Email</Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-white border-end-0"><Mail size={18} className="text-muted"/></InputGroup.Text>
                <Form.Control type="email" placeholder="votre@email.com" className="border-start-0 ps-0" />
              </InputGroup>
            </Form.Group>

            <Form.Group className="mb-3 text-start">
              <Form.Label className="small fw-bold">Mot de passe</Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-white border-end-0"><Lock size={18} className="text-muted"/></InputGroup.Text>
                <Form.Control type="password" placeholder="••••••••" className="border-start-0 ps-0" />
              </InputGroup>
            </Form.Group>

            <Form.Group className="mb-4 text-start">
              <Form.Label className="small fw-bold">Confirmer le mot de passe</Form.Label>
              <InputGroup>
                <InputGroup.Text className="bg-white border-end-0"><Lock size={18} className="text-muted"/></InputGroup.Text>
                <Form.Control type="password" placeholder="••••••••" className="border-start-0 ps-0" />
              </InputGroup>
            </Form.Group>

            <Button className="w-100 border-0 mb-3" style={{ backgroundColor: '#1a472a', padding: '12px', borderRadius: '10px' }}>
              S'inscrire
            </Button>
            
            <p className="small text-muted">
              Déjà un compte ? <Link to="/Connexion" className="text-success fw-bold text-decoration-none">Se connecter</Link>
            </p>
          </Form>
        </Card.Body>
      </Card>
    </Container>

        </>
    );
}

export default Inscription;