import { Button } from "@/components/ui/button";
import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { revalidateLogic } from "@tanstack/react-form";
import { registerFormOpts, registerFormSchema } from "./shared";
import { useAppForm } from "@/hooks/form";
import { RegisterSkills } from "./RegisterSkills";

export default function RegisterForm() {
  const form = useAppForm({
    ...registerFormOpts,
    onSubmit: ({ value, meta }) => {
      console.log(value);
      console.log(registerFormSchema.parse(value));
      console.log(meta);
    },
    validators: {
      onDynamic: registerFormSchema,
    },
    validationLogic: revalidateLogic({
      mode: "submit",
      modeAfterSubmission: "blur",
    }),
  });

  return (
    <div className="text-start max-w-[400px] p-4">
      {/* {JSON.stringify(errors)} */}
      <form.AppForm>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit({ key: "value" });
          }}
        >
          <FieldGroup>
            <form.AppField name="firstName">
              {(field) => {
                return (
                  <field.TextInput
                    id="firstName"
                    label="First Name"
                    description="Your First Name"
                  />
                );
              }}
            </form.AppField>

            <form.AppField name="lastName">
              {(field) => (
                <field.TextInput
                  id="lastName"
                  label="Last Name"
                  description="Your Last Name"
                />
              )}
            </form.AppField>

            <form.AppField name="address.street">
              {(field) => {
                return (
                  <field.TextInput
                    label="Street"
                    id="addressStreet"
                    description="Some Description"
                  />
                );
              }}
            </form.AppField>
            <form.AppField name="password">
              {(field) => {
                return (
                  <field.TextInput
                    label="Password"
                    id="password"
                    type="password"
                    description="Your password (must be at least 8 characters long)"
                  />
                );
              }}
            </form.AppField>

            <form.AppField name="confirmPassword">
              {(field) => {
                return (
                  <field.TextInput
                    label="Confirm Password"
                    id="confirmPassword"
                    type="password"
                    description="Confirm your password."
                  />
                );
              }}
            </form.AppField>

            <RegisterSkills form={form} />

            <form.AppField name="acceptTerms">
              {(field) => {
                return <field.Checkbox id="acceptTerms" label="Accept Terms" />;
              }}
            </form.AppField>
          </FieldGroup>

          <form.SubmitButton />
        </form>
      </form.AppForm>
    </div>
  );
}
