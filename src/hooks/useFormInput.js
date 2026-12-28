import { useState } from "react";

export function useFormInput(initialValues) {
  const [values, setValues] = useState(initialValues);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function resetForm() {
    setValues(initialValues);
  }

  return { values, handleChange, resetForm };
}
