import { useState } from "react";


export default function useForm(initialValue) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{5,}$/;

    const [formData, setFormData] = useState(initialValue);
    const { firstName, lastName, email, password, confirmPassword} = formData

    function handleInput(event){
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    function validateForm(event){

        var errorMessage = '';

        event.preventDefault();

        if (!firstName || !lastName) {
            errorMessage = "First and last name have to be filled in!"
        } else if (!emailRegex.test(email)) {
            errorMessage = "Please enter a correct email"
        } else if (!passwordRegex.test(password)) {
            errorMessage = "Make sure that your password is at least 5 characters long, includes both uppercase and lowercase letters, as well as numbers and special symbols"
        } else if (password !== confirmPassword) {
            errorMessage = "Make sure both passwords match"
        } else {
            alert(JSON.stringify(formData));
            setFormData(initialValue)
            return
        }

        setFormData({ ...formData, error: errorMessage})
    }

    return {validateForm, formData, handleInput}
}