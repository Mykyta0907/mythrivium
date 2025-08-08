"use client";


import {useState, useCallback} from "react";
import './TableForm.scss';

export default function TableForm () {
    const [formData, setFormData] = useState({
        message: "",
        email: "",
    });
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);

    const handleChange = (e) => {
        const {id, value} = e.target;
        setFormData((prev) => ({...prev, [id]: value}));
    };
    const validateForm = useCallback(() => {
        const newErrors = {};
        const {message, email,} = formData;

        if (!message) newErrors.message = "Incorrect.";
        if (message.length < 5) newErrors.message = 'Message should be at least 5 characters.';
        if (!email || !/\S+@\S+\.\S+/.test(email)) newErrors.email = "Valid email is required.";

        setError(newErrors);
        return Object.keys(newErrors).length === 0; // return true if no errors
    },[formData]);
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            setMessage("Please fill in all required fields correctly.");
            setIsError(true);
        }
    }

    return (
        <form className = 'form-item'>
            <div className = 'form-input-container'>
                <input className = 'form-control' type = 'email' placeholder = 'Email '/>
                <input className = 'form-control' type = 'text' placeholder = 'Message'/>
                {message && (
                    <p key = {message} className = {`alert-custom ${isError ? 'alert-danger' : 'alert-success'}`}>
                        {message}
                    </p>
                )}
            </div>
            <div className = 'checkbox'>
                <div className = 'checkbox-wrapper'>
                    <input type = 'checkbox'/>
                    <p className = 'checkbox-txt'>I’m not a robot</p>
                </div>
                <button onClick = {handleSubmit} className = 'btn-send'>
                    send
                </button>
            </div>
        </form>
    )
}