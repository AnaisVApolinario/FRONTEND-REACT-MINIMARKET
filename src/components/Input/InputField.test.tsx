import { fireEvent, render, screen } from "@testing-library/react";
import InputField from "./InputField";

const renderInputField = (props = {}) => {
  return render(<InputField {...props} />);
};

describe("InputField Component", () => {
  
  test("should render the component", () => {
    const container = renderInputField();
    expect(container).toBeDefined();
  });

  test("should calls onChange when the input value changes", () => {
    const handleChange = jest.fn();
    renderInputField({
      onChange: handleChange,
      placeholder: "Enter text",
    });

    const inputElement = screen.getByPlaceholderText("Enter text");
    fireEvent.change(inputElement, { target: { value: "new value" } });

    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  test("should renders children inside the component", () => {
    renderInputField({
      children: <span>Extra content</span>,
    });

    const childElement = screen.getByText("Extra content");
    expect(childElement).toBeInTheDocument();
  });

  test("should applies default input class", () => {
    renderInputField();

    const inputElement = screen.getByRole("textbox");
    expect(inputElement).toHaveClass("form__input");
  });

  test("should applies correct class when backgroundInput is provided", () => {
    renderInputField({
      backgroundInput: "primary",
    });

    const inputElement = screen.getByRole("textbox");
    expect(inputElement).toHaveClass("form__input");
    expect(inputElement).toHaveClass("form__input--primary");
  });
});

// test("should applies the correct class for custom styles", () => {
//   render(
//     <InputField
//       id="test-input"
//       label="Test Label"
//       backgroundInput="primary"
//     />
//   );
//   // Verifica que el contenedor tenga la clase personalizada
//   const divElement = screen.getByRole("group", { name: /Test Label/i });
//   expect(divElement).toBeInTheDocument();
// });
