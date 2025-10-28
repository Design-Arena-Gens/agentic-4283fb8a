import { fireEvent, render, screen } from "@testing-library/react";
import { ContactForm } from "@/components/ContactForm";

describe("ContactForm", () => {
  it("updates the message field", () => {
    render(<ContactForm />);

    const textarea = screen.getByLabelText(/project details/i);
    fireEvent.change(textarea, { target: { value: "Building a delightful new SaaS experience." } });

    expect(textarea).toHaveValue("Building a delightful new SaaS experience.");
  });
});
