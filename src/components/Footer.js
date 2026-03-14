import { Container} from 'react-bootstrap';

function Footer(){
    return (
        <>
               {/* --- FOOTER --- */}
      <footer className="footer-custom text-center">
        <Container>
          <p className="mb-1" style={{ fontSize: '1.2rem' }}>جَزَاكَ اللهُ خَيْرًا</p>
          <p className="mb-0">Qu'Allah vous récompense en bien</p>
        </Container>
      </footer>
        </>
    )
};
export default Footer;