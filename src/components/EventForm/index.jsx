import "./EventForm.style.css";
import { InputField } from "../InputField";
import { FormField } from "../FormField";
import { Label } from "../Label";
import { FormTitle } from "../FormTitle";

export function EventForm() {
  return (
    <form className="form-event">
      <FormTitle>Preencha para criar um evento:</FormTitle>
      <FormField>
        <Label htmlFor="nome">Qual o nome do evento?</Label>
        <InputField
          name="nomeEvento"
          type="text"
          id="nome"
          placeholder="Summer dev hits"
        />
      </FormField>
    </form>
  );
}
