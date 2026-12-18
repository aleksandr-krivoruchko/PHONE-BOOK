import { useState } from 'react';
import { Btn, FormStyle, Label, Input } from './FormStyle.styled';
// import { useUpdateContact } from '../../redux/contacts/contactsSlice';
import * as contactsOperations from '../../redux/contacts/contactsOperations';
import { useDispatch } from 'react-redux';
import { normalizePhone, phoneInputProps } from '../../services/phone';

export function ModalForm({ contact, onSubmitted }) {
  const [name, setName] = useState(contact.name);
  const [number, setNumber] = useState(normalizePhone(contact.number));
  //   const updateContact = useUpdateContact();
  const dispatch = useDispatch();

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

    dispatch(
      contactsOperations.updateContact({ id: contact.id, name, number })
    );
    onSubmitted?.();
  }

  return (
    <FormStyle onSubmit={handleSubmit}>
      <Label>
        Ім'я
        <Input value={name} onChange={handleChange} type="text" name="name" />
      </Label>

      <Label>
        Номер
        <Input
          value={number}
          onChange={handleChange}
          {...phoneInputProps}
          name="number"
          required
        />
      </Label>
      <Btn type="submit">Оновити контакт</Btn>
    </FormStyle>
  );
}
