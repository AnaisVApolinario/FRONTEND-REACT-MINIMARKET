import { useState } from 'react';
import styles from './Footer.module.css'; 

const Footer= () => {
   const [subscribed, setSubscribed] = useState(false);
   
   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubscribed(true);
    event.currentTarget.reset();
  };
  
  return (
    <footer className={styles['footer']}>
      <div className={styles['footer__contact']}>
        <h2 className={styles['footer__title']}>Contacto</h2>
        <p className={styles['footer__item']}>
          <i className="bx bxs-map" aria-hidden="true"></i> Dirección: Calle Rosas 123, Lima, Perú
        </p>
        <p className={styles['footer__item']}>
          <i className="bx bxs-phone" aria-hidden="true"></i> Teléfono: +51 956 789 245
        </p>
        <p className={styles['footer__item']}>
          <i className="bx bxs-envelope" aria-hidden="true"></i> Correo: tam@gmail.com
        </p>
      </div>

      <div className={styles['footer__newsletter']}>
        <h2 className={styles['footer__title']}>Suscríbete</h2>
        <p className={styles['footer__description']}>
          Recibe actualizaciones, accede a ofertas exclusivas y más.
        </p>
        <form className={styles['footer__newsletter-input']} onSubmit={handleSubmit}>
          <input
            className={styles['footer__input']}
            type="email"
            placeholder="Ingresa tu correo"
            aria-label="Correo electrónico"
            required
          />
          <button className={styles['footer__button']} type="submit">
            Enviar
          </button>
        </form>
        {subscribed && (
          <p className={styles['footer__success']} role="status">
            ¡Gracias por suscribirte!
          </p>
        )}
      </div>

      <p className={styles['footer__copyright']}>
        © {new Date().getFullYear()} TAM. Todos los derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;