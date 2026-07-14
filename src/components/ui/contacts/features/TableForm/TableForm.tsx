"use client";

import { useState } from "react";
import { animationLeftToRight, animationTopToBottom } from "@/styles/animationVariables";
import { motion } from "framer-motion";
import Container from "@/components/shared/container/Container";
import Button from "@/components/shared/button/Button";
import clsx from "clsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema } from "@/schemas/schemas";
import "./TableForm.scss";


export default function TableForm() {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm( {
    resolver: zodResolver( formSchema ),
    defaultValues: {
      email: "",
      message: "",
      checkBox: false,
    },
  } );

  const onSubmit = async (data: { email: string; message: string }) => {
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

      setSubmitError( null );
      reset();
    }
    catch {
      setSubmitError( "Failed to send message. Please try again later." );
    }
  };

  return (
      <form className="form-item" onSubmit={ handleSubmit( onSubmit ) }>
        <Container className="form-input-container">
          <input className="form-control" placeholder="Email" type="email"
                 { ...register( "email" ) }
          />
          { errors.email && (
              <motion.p variants={ animationTopToBottom } className={ clsx( "alert-danger" ) }>
                { errors.email.message }
              </motion.p>
          ) }
          <motion.textarea variants={ animationTopToBottom } className="form-control" placeholder="Message"
                           { ...register( "message" ) }
          />
          { errors.message && (
              <motion.p className={ clsx( "alert-danger" ) }>
                { errors.message.message }
              </motion.p>
          ) }
        </Container>
        <Container className="checkbox">
          <Container className="checkbox-wrapper">
            <input type="checkbox" { ...register( "checkBox" ) } />
            { errors.checkBox && (
                <motion.p variants={ animationLeftToRight } className={ clsx( "alert-danger" ) }>
                  { errors.checkBox.message }
                </motion.p>
            ) }
            <p className="checkbox-txt">I’m not a robot</p>
          </Container>
          <Button className="btn-send" disabled={ isSubmitting }>
            send
          </Button>
        </Container>
        { isSubmitSuccessful && !submitError && (
            <motion.p variants={ animationTopToBottom } className={ clsx( "alert-success" ) }>
              Message sent successfully!
            </motion.p>
        ) }
        { submitError && (
            <motion.p variants={ animationTopToBottom } className={ clsx( "alert-danger" ) }>
              { submitError }
            </motion.p>
        ) }
      </form>
  );
}
