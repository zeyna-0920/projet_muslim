import React from 'react';
import { Col, Card } from 'react-bootstrap';



export const HadithCard = ({ text, author }) => (
  <Col md={4}>
    <Card className="card-custom p-4 shadow-sm">
      <Card.Body>
        <p className="fst-italic">"{text}"</p>
        <footer className="mt-3 text-success fw-bold">{author}</footer>
        <small className="text-muted d-block mt-1 fs-6">Rapporté par Al-Boukhari et Mouslim</small>
      </Card.Body>
    </Card>
  </Col>
);

 export const PillarCard = ({ title, desc, icon }) => (
  <Col md={4}>
    <Card className="card-custom p-3 border-start border-4 border-success">
      <Card.Body>
        <h5 className="fw-bold text-success">{icon} {title}</h5>
        <p className="small text-muted mb-0 fs-6">{desc}</p>
      </Card.Body>
    </Card>
  </Col>
);

 export const ZikrCard = ({ arabic, phonetic, trans, repeat }) => (
  <Col md={4}>
    <Card className="card-custom text-center p-3 shadow-sm">
      <Card.Body>
        <h3 className="mb-3 text-warning">{arabic}</h3>
        <p className="mb-1 fw-bold text-success fs-6">{phonetic}</p>
        <p className="text-muted small mb-3 fs-6">{trans}</p>
        <div className="bg-light rounded-pill py-1 small text-success fs-6">À répéter {repeat}</div>
      </Card.Body>
    </Card>
  </Col> 
  );
  