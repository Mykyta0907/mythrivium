"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "@/shared/schemas/schemas";
import "./ContactForm.scss";


export default function ContactForm() {
  const [status, setStatus] = useState<{ failed: boolean; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm( {
    resolver: zodResolver( formSchema ),
    defaultValues: {
      email: "",
      message: "",
      checkBox: false,
    },
  } );

  const onSubmit = async (data: { email: string; message: string }) => {
    setStatus( null );
    try {
      const response = await fetch( `${ process.env.NEXT_PUBLIC_BASE_URL }/api/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( {
          email: data.email,
          message: data.message,
        } ),
      } );

      if (!response.ok) {
        throw new Error( `Request failed: ${ response.status }` );
      }

      setStatus( { failed: false, text: "Message sent successfully!" } );
      reset();
    }
    catch {
      setStatus( { failed: true, text: "Failed to send message. Please try again later." } );
    }
  };

  const describe = (name: "email" | "message" | "checkBox") => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${ name }-error` : undefined,
  });

  const renderError = (name: "email" | "message" | "checkBox") => errors[name] && (
      <p className="contact-form__error" id={ `${ name }-error` }>{ errors[name].message }</p>
  );

  return (
      <form className="contact-form" noValidate onSubmit={ handleSubmit( onSubmit, () => setStatus( null ) ) }>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="email" { ...describe("email") } { ...register("email") }/>
        { renderError("email") }
        <label htmlFor="message">Message</label>
        <textarea id="message" rows={ 5 } { ...describe("message") } { ...register("message") }/>
        { renderError("message") }
        <label className="contact-form__check">
          <input type="checkbox" { ...describe("checkBox") } { ...register("checkBox") }/>
          I’m not a robot
        </label>
        { renderError("checkBox") }
        <button type="submit" className="button" disabled={ isSubmitting }>Send</button>
        <p role="status" className={ status?.failed ? "contact-form__error" : "contact-form__success" }>
          { status?.text }
        </p>
      </form>
  );
}
