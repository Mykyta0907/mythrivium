"use client";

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
          to: data.email,
          text: data.message,
        } ),
      } );

      if (!response.ok) {
        throw new Error( `Ошибка запроса: ${ response.status }` );
      }

      reset();
    }
    catch (err) {
      throw new Error( `Ошибка запроса: ${ err }` );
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
      </form>
  );
}
