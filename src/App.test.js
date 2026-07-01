import { render, screen } from "@testing-library/react";
import Square from "./Square";

test("renders learn react link", () => {
  render(<Square />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
