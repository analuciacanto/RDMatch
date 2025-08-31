// useForm.js
import { useState } from 'react';

const useForm = (initialState) => {
  const [formData, setFormData] = useState(initialState);

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleReset = () => setFormData(initialState);
  return { formData, handleChange, handleReset };
};

export default useForm;
