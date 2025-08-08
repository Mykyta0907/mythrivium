"use client";


import {memo, useEffect, useState} from "react";
import {motion} from "framer-motion";
import Image from "next/image";
import FirstPhoto from '@/public/images/contacts/eeac1a0920d190528ca5915a890eee43af08230f.png';
import MiddlePhoto from '@/public/images/contacts/0dc1c7d58b5691722b375d8826961abc7ec0603a.png';
import LastPhoto from '@/public/images/contacts/eb6c258d170172511e4040d4526bee28f6a0f0fd.png';
import {animationLeftToRight} from "@/lib/animationVariables";
import TableForm from "@/components/ui/contacts/ui/TableForm/TableForm";
import './TableBody.scss';

function TableBody () {
    const [startForm, setStartForm] = useState(false);

    useEffect(() => {
        const formTimer = setTimeout(() => {
            setStartForm(true);
        }, 700);

        return () => clearTimeout(formTimer);
    }, []);

    return (
        <motion.div initial = "hidden" animate = {startForm ? "visible" : "hidden"} variants = {animationLeftToRight}
            className = 'form'>
            <div className = 'form-first-item form_layout'>
                <Image className = 'photo-form form-first-photo' alt = 'photo-form' src = {FirstPhoto}/>
            </div>
            <div className = 'form-container'>
                <div className = 'form-header'>
                    <h1 className = 'form-txt'>Write to us</h1>
                    <p className = 'form-txt'>We are a studio that develops and creates digital art.</p>
                </div>
                <TableForm/>
            </div>
            <div className = 'form-middle-item form_layout'>
                <Image className = 'photo-form form-middle-photo' alt = 'photo-form' src = {MiddlePhoto}/>
            </div>
            <div className = 'form-last-item form_layout'>
                <Image className = 'photo-form form-last-photo' alt = 'photo-form' src = {LastPhoto}/>
            </div>
        </motion.div>
    )
}

export default memo(TableBody);