import { useNavigate } from "react-router-dom";
import { ModuleRoutes } from "../router/routes";
import { useVisibilityContext } from "../context/VisibilityContext";
import { useCartContext } from "../context/CartContext";


export const useIconEventHandle= () => {
  const {toggle } = useVisibilityContext();
  const navigate = useNavigate();
  const { clearCart } = useCartContext();

  const handleUserClick = () => {
    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("firstname");
    clearCart();
    navigate(ModuleRoutes.LOGIN);
  };
  const handleCartClick = () => navigate(ModuleRoutes.CART);
  const handleSearchToggle = () => toggle("search");

  return {
    user: handleUserClick,
    cart: handleCartClick,
    search: handleSearchToggle,
  };
};