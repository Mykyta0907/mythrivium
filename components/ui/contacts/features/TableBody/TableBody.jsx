"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { animationLeftToRight } from "@/styles/animationVariables";
import TableForm from "@/components/ui/contacts/features/TableForm/TableForm";
import Container from "@/components/shared/container/Container";
import "./TableBody.scss";


export default function TableBody() {
  return (
      <motion.div initial = 'hidden' animate = 'visible' variants = {animationLeftToRight} className = 'form'>
        <Container className = 'form-first-item form_layout'>
          <Image width = {700} height = {700} className = 'photo-form form-first-photo' alt = 'photo-form'
              src = 'https://res.cloudinary.com/dvcngotdn/image/upload/v1770750992/eeac1a0920d190528ca5915a890eee43af08230f_gr1eoc.png'/>
        </Container>
        <Container className = 'form-container'>
          <Container className = 'form-header'>
            <h1 className = 'form-txt'>Write to us</h1>
            <p className = 'form-txt'>We are a studio that develops and creates digital art.</p>
          </Container>
          <TableForm/>
        </Container>
        <Container className = 'form-middle-item form_layout'>
          <Image width = {700} height = {700} className = 'photo-form form-middle-photo' alt = 'photo-form'
              src = 'https://res.cloudinary.com/dvcngotdn/image/upload/v1770750999/0dc1c7d58b5691722b375d8826961abc7ec0603a_1_z7qfbd.png'/>
        </Container>
        <Container className = 'form-last-item form_layout'>
          <Image width = {700} height = {700} className = 'photo-form form-last-photo' alt = 'photo-form'
              src = 'https://res.cloudinary.com/dvcngotdn/image/upload/v1770750999/0dc1c7d58b5691722b375d8826961abc7ec0603a_1_z7qfbd.png'/>
        </Container>
      </motion.div>
  );
}

