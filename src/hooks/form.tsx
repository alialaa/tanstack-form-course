import { createFormHook } from "@tanstack/react-form";
import { fieldContext, formContext } from "./form-context";
import TextInput from "@/components/form/TextInput";
import Select from "@/components/form/Select.tsx";
import Checkbox from "@/components/form/Checkbox.tsx";
import SubmitButton from "@/components/form/SubmitButton";

export const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldContext: fieldContext,
  formContext: formContext,
  fieldComponents: {
    TextInput: TextInput,
    Select: Select,
    Checkbox: Checkbox,
  },
  formComponents: {
    SubmitButton: SubmitButton,
  },
});
