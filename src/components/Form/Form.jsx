import { useState } from 'react';
import { Btn, FormStyle, Label, Input } from './FormStyle.styled';
import { useAddContact } from '../../redux/contacts/contactsSlice';
import { normalizePhone, phoneInputProps } from '../../services/phone';

export function Form() {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const addContact = useAddContact();

  function handleChange(e) {
    const { name, value } = e.currentTarget;

    switch (name) {
      case 'name':
        setName(value);
        break;

      case 'number':
        setNumber(normalizePhone(value));
        break;

      default:
        break;
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    addContact(name, number);

    reset();
  }

  function reset() {
    setName('');
    setNumber('');
  }

  return (
    <FormStyle onSubmit={handleSubmit}>
      <Label>
        Ім'я
        <Input
          value={name}
          onChange={handleChange}
          type="text"
          name="name"
          pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
          title="Ім’я може містити лише літери, апостроф, тире та пробіли. Наприклад, Тарас Шевченко"
          required
          autoComplete="off"
        />
      </Label>

      <Label>
        Номер
        <Input
          value={number}
          onChange={handleChange}
          {...phoneInputProps}
          name="number"
          required
          autoComplete="off"
        />
      </Label>
      <Btn type="submit">Додати контакт</Btn>
    </FormStyle>
  );
}
