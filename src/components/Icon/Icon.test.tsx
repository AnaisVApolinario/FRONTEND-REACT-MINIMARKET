import { fireEvent, render, screen } from '@testing-library/react';
import Icon from './Icon';

// Mock de los estilos para evitar que se generen errores por el archivo CSS
jest.mock('./Icon.module.css', () => ({
  icon: 'mock-icon-class',
}));
const handleClick = jest.fn();

describe('Icon Component', () => {
  it('renders correctly with default props', () => {
    render(<Icon iconName="test-icon"/>);
    const icon = screen.getByRole('img'); // Usamos el rol "img" como ejemplo
    expect(icon).toBeInTheDocument(); // Verifica que el icono está en el documento
    expect(icon).toHaveClass('mock-icon-class test-icon'); // Verifica las clases aplicadas
    });

  it('should render children correctly', () => {
    render(<Icon iconName="test-icon">10</Icon>);
    
    const icon = screen.getByText('10');
    expect(icon).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    render(<Icon iconName="test-icon" onClick={handleClick} />);
    
    const icon = screen.getByRole('img'); // O el tag <i> dependiendo de tu implementación
    /*Dispara el evento de clic sobre el ícono encontrado. 
    Esto imita la acción del usuario de hacer clic sobre 
    el ícono.
    */
   fireEvent.click(icon);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

});

// });