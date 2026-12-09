"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod"
 
// implement zod validation
const formSchema = z.object({
  email: z
    .email()
    .min(5, "Email must be at least 5 characters.")
    .max(32, "Email must be at most 50 characters."),
  password: z
    .string()
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 
        "Password has at least one uppercase character, at least one lower case character, at least one digit, at least one special character."
    )
    .min(8, "Password must be at least 8 characters."),
    confirmPassword: z
    .string()
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 
        "Password has at least one uppercase character, at least one lower case character, at least one digit, at least one special character."
    )
    .min(8, "Password must be at least 8 characters.")
}).refine((data)=> data.password === data.confirmPassword, {
    error: "Password doesn't match.",
    path: ["confirmPassword"]   // path of error
});


// handle login when submit 
function onSubmit(data : z.infer<typeof formSchema> ){
    console.log(`=> Data from SubmitForm:`, data);
}

export default function LoginFormController() {

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: ""
        }
    });

  return (
    <Card className="w-full sm:max-w-md">
        <CardHeader>
            <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardContent>
            <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
                <FieldGroup>
                    {/* email */}
                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="form-rhf-demo-title">
                                Email
                            </FieldLabel>
                            <Input
                            {...field}
                            id="form-rhf-demo-title"
                            aria-invalid={fieldState.invalid}
                            placeholder="example@gmail.com"
                            autoComplete="off"
                            />
                            {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                        )}
                    />

                    {/* password */}
                    <Controller
                        name="password"
                        control={form.control}
                        render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="form-rhf-demo-description">
                            Password
                            </FieldLabel>

                            <Input
                            {...field}
                            id="form-rhf-demo-title"
                            aria-invalid={fieldState.invalid}
                            placeholder="!23$$SFGdsa"
                            autoComplete="off"
                            type="password"
                            />
                            {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                        )}
                    />

                    {/* confirm password */}
                    <Controller
                        name="confirmPassword"
                        control={form.control}
                        render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="form-rhf-demo-description">
                            Confirm Password
                            </FieldLabel>

                            <Input
                            {...field}
                            id="form-rhf-demo-title"
                            aria-invalid={fieldState.invalid}
                            placeholder="!23$$SFGdsa"
                            autoComplete="off"
                            type="password"
                            />
                            {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                            )}
                        </Field>
                        )}
                    />
                </FieldGroup>
            </form>
        </CardContent>

        <CardFooter>
            <Field orientation="horizontal">
                <Button type="submit" form="form-rhf-demo">
                    Login
                </Button>
            </Field>
        </CardFooter>
    </Card>
  );
}
