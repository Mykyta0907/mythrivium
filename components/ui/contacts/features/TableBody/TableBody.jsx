"use client";

import {motion} from "framer-motion";
import Image from "next/image";
import FirstPhoto from '@/public/images/contacts/eeac1a0920d190528ca5915a890eee43af08230f.png';
import MiddlePhoto from '@/public/images/contacts/0dc1c7d58b5691722b375d8826961abc7ec0603a.png';
import LastPhoto from '@/public/images/contacts/eb6c258d170172511e4040d4526bee28f6a0f0fd.png';
import {animationLeftToRight} from "@/styles/animationVariables";
import TableForm from "@/components/ui/contacts/features/TableForm/TableForm";
import Container from "@/components/shared/container/Container";
import './TableBody.scss';

export default function TableBody () {
    return (
        <motion.div initial = "hidden" animate = "visible" variants = {animationLeftToRight}
            className = 'form'>
            <Container className = 'form-first-item form_layout'>
                <Image className = 'photo-form form-first-photo' alt = 'photo-form' src = {FirstPhoto}/>
            </Container>
            <Container className = 'form-container'>
                <Container className = 'form-header'>
                    <h1 className = 'form-txt'>Write to us</h1>
                    <p className = 'form-txt'>We are a studio that develops and creates digital art.</p>
                </Container>
                <TableForm/>
            </Container>
            <Container className = 'form-middle-item form_layout'>
                <Image className = 'photo-form form-middle-photo' alt = 'photo-form' src = {MiddlePhoto}/>
            </Container>
            <Container className = 'form-last-item form_layout'>
                <Image className = 'photo-form form-last-photo' alt = 'photo-form' src = {LastPhoto}/>
            </Container>
        </motion.div>
    )
}

