import { createFormHook } from "@tanstack/react-form";
import { fieldContext, formContext } from "./form-context";
import { lazy } from "react";

const TextInput = lazy(() => import("@/components/form/TextInput.tsx"));
const Select = lazy(() => import("@/components/form/Select.tsx"));
const Checkbox = lazy(() => import("@/components/form/Checkbox.tsx"));
const SubmitButton = lazy(() => import("@/components/form/SubmitButton.tsx"));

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
