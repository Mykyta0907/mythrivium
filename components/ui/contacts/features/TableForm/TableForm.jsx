"use client";


import {animationLeftToRight, animationTopToBottom} from "@/styles/animationVariables";
import {motion} from "framer-motion";
import {useCallback, useState} from "react";
import './TableForm.scss';

export default function TableForm () {
    const [formData, setFormData] = useState({
        message: "",
        email: "",
        checkBox: false,
    });
    const [error, setError] = useState("");
    const [isError, setIsError] = useState(false);

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target;

        setFormData(prevData => {
            const updated = {...prevData, [name]: type === 'checkbox' ? checked : value};
            console.log(updated);
            return updated;
        });
    };
    const validateForm = useCallback(() => {
        const newErrors = {};
        const {message, email, checkBox} = formData;

        if (!message) newErrors.message = "Message should be at least 5 characters";
        if (!email || !/\S+@\S+\.\S+/.test(email)) newErrors.email = "Valid email is required";
        if (!checkBox) newErrors.checkBox = "Select chekBox";

        setError(newErrors);

        return Object.keys(newErrors).length === 0;
    }, [formData]);
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            setIsError(true);
            return;
        }
        try{
            const response = await fetch("http://localhost:3000/api/contacts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    to: formData.email,
                    text: formData.message,
                }),
            });
            if (!response.ok) {
                throw new Error(`Ошибка запроса: ${response.status}`);
            }
            setIsError(false);
            setFormData({
                message: "",
                email: "",
                checkBox: false,
            });

        } catch (err){
            console.error(err);
        }
    };

    return (
        <form className = 'form-item' onSubmit = {handleSubmit}>
            <div className = 'form-input-container'>
                <input className = 'form-control' placeholder = 'Email ' type = "email" name = "email"
                    value = {formData.email} onChange = {handleChange}/>
                {error.email && (
                    <motion.p variants = {animationTopToBottom} key = {error.email}
                        className = {`${isError ? 'alert-danger' : 'alert-success'}`}>
                        {error.email}
                    </motion.p>
                )}
                <motion.textarea variants = {animationTopToBottom} className = 'form-control' placeholder = 'Message'
                    name = "message" value = {formData.message} onChange = {handleChange}/>
                {error.message && (
                    <motion.p key = {error.message} className = {`${isError ? 'alert-danger' : 'alert-success'}`}>
                        {error.message}
                    </motion.p>
                )}
            </div>
            <div className = 'checkbox'>
                <div className = 'checkbox-wrapper'>
                    <input type = "checkbox" name = "checkBox" checked = {formData.checkBox} onChange = {handleChange}/>
                    {error.checkBox && (
                        <motion.p variants = {animationLeftToRight} key = {error.checkBox}
                            className = {`${isError ? 'alert-danger' : 'alert-success'}`}>
                            {error.checkBox}
                        </motion.p>
                    )}
                    <p className = 'checkbox-txt'>I’m not a robot</p>
                </div>
                <button className = 'btn-send'>
                    send
                </button>
            </div>
        </form>
    )
}

