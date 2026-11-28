import styles from "./Banner.module.css";
import banner from "../../assets/banner.png";
const Banner = () => {
  return (
    <section className={styles["banner"]}>
      <div className={styles["banner__text"]}>
        <h1>TODO LO QUE NECESITAS</h1>
        <h2>EN UN SOLO LUGAR</h2>
        <a href="#productos" className={styles["banner__cta"]}>
          Ver productos
        </a>
      </div>
      <div className={styles["banner__img"]}>
         <img src={banner} alt="Canasta con frutas, verduras y lácteos" />
      </div>
    </section>
  );
};

export default Banner;
