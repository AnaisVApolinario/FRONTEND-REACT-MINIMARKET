import styles from './CounterButton.module.css';
interface ICounterButton {
  type: "increment" | "decrement";
  onClick: () => void;
  disabled?: boolean;
}

export const CounterButton: React.FC<ICounterButton> = ({type, onClick,  disabled = false }) => {

  return (
    <button
      type="button"
      className={styles['product__quantity-button']}
      onClick={onClick}
      disabled={disabled}
      aria-label={type === "increment" ? "Aumentar cantidad" : "Disminuir cantidad"}
    >
      {type === "increment" ? "+" : "-"}
    </button>
  );
};