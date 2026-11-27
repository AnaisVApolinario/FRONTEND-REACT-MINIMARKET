// import { render, screen } from '@testing-library/react';
// import HeaderRightIcons from './HeaderRightIcons';
// import { IconName } from '../../domain/IconName';
// import { useCartContext } from '../../context/CartContext';

// // Mock de hooks
// jest.mock('../../hooks/useIsDesktop', () => jest.fn());
// jest.mock('../../context/CartContext', () => ({
//   useCartContext: jest.fn(),
// }));

// describe('HeaderRightIcons', () => {
//   const mockEvents = {
//     user: jest.fn(),
//     search: jest.fn(),
//     cart: jest.fn(),
//   };

//   beforeEach(() => {
//     jest.clearAllMocks();
//   });

//   // it('should render icons based on screen size', () => {
//   //   // Simulamos el comportamiento de useIsDesktop para el caso de escritorio
//   //   (useIsDesktop as jest.Mock).mockReturnValue(true);
    
//   //   // Mock del contexto de carrito
//   //   (useCartContext as jest.Mock).mockReturnValue({
//   //     getCartQuantity: jest.fn().mockReturnValue(5), // Simula un valor
//   //   });

//   //   render(<HeaderRightIcons events={mockEvents} />);
    
//   //   // Verificar que los iconos se renderizan
//   //   expect(screen.getByText(IconName.User)).toBeInTheDocument();
//   //   expect(screen.getByText(IconName.Search)).toBeInTheDocument();
//   //   expect(screen.getByText(IconName.Cart)).toBeInTheDocument();
//   //   expect(screen.getByText('5')).toBeInTheDocument(); // Cantidad en el carrito
//   // });

//   it('should not render User icon on mobile', () => {
//     // Simulamos el comportamiento de useIsDesktop para el caso móvil
//     (useCartContext as jest.Mock).mockReturnValue(false);
    
//     render(<HeaderRightIcons events={mockEvents} />);
    
//     // Verificar que el icono de usuario no se renderiza en móviles
//     expect(screen.queryByText(IconName.User)).toBeNull();
//     expect(screen.getByText(IconName.Search)).toBeInTheDocument();
//     expect(screen.getByText(IconName.Cart)).toBeInTheDocument();
//   });

  // it('should call onClick when an icon is clicked', () => {
  //   (useCartContext as jest.Mock).mockReturnValue(true);
  //   (useCartContext as jest.Mock).mockReturnValue({
  //     getCartQuantity: () => 0,
  //   });

  //   render(<HeaderRightIcons events={mockEvents} />);
    
  //   // Verificar que se llama a onClick cuando el ícono de "user" es clickeado
  //   fireEvent.click(screen.getByText(IconName.User));
  //   expect(mockEvents.user).toHaveBeenCalledTimes(1);

  //   // Verificar que se llama a onClick cuando el ícono de "search" es clickeado
  //   fireEvent.click(screen.getByText(IconName.Search));
  //   expect(mockEvents.search).toHaveBeenCalledTimes(1);

  //   // Verificar que se llama a onClick cuando el ícono de "cart" es clickeado
  //   fireEvent.click(screen.getByText(IconName.Cart));
  //   expect(mockEvents.cart).toHaveBeenCalledTimes(1);
  // });
// });