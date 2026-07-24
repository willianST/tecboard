import "./eventForm.styles.css";
import { InputField } from "../InputField";
import { FormField } from "../FormField";
import { Label } from "../Label";
import { FormTitle } from "../FormTitle";
import { DropDownList } from "../DropDownList";
import { Button } from "../Button";

export function EventForm({ themes, onSubmitEvent }) {
  function handleSubmit(formData) {
    const event = {
      cover: formData.get("eventCover"),
      theme: themes.find((item) => item.id == formData.get("eventTheme")),
      date: new Date(formData.get("eventDate")),
      title: formData.get("eventName"),
    };
    onSubmitEvent(event);
  }

  return (
    <form className="form-event" action={handleSubmit}>
      <FormTitle>Preencha para criar um evento:</FormTitle>
      <div className="fields">
        <FormField>
          <Label htmlFor="eventName">Qual o nome do evento?</Label>
          <InputField
            name="eventName"
            type="text"
            id="eventName"
            placeholder="Summer dev hits"
          />
        </FormField>
        <FormField>
          <Label htmlFor="eventCover">Qual a endereço da imagem de capa?</Label>
          <InputField
            name="eventCover"
            type="text"
            id="eventCover"
            placeholder="http://..."
          />
        </FormField>
        <FormField>
          <Label htmlFor="eventDate">Data do evento</Label>
          <InputField name="eventDate" type="date" id="eventDate" />
        </FormField>
        <FormField>
          <Label htmlFor="eventTheme">Tema do evento</Label>
          <DropDownList id="eventTheme" name="eventTheme" itens={themes} />
        </FormField>
      </div>
      <div className="action">
        <Button>Criar evento</Button>
      </div>
    </form>
  );
}
