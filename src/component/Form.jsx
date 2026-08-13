import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Form = () => {
    const [formdata, setFormdata] = useState({
        firstname: "",
        lastname: ""
    });

    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormdata({
            ...formdata,
            [name]: value
        });

        // Input bharte hi uska error remove karo
        setErrors({
            ...errors,
            [name]: ""
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newErrors = {};

        if (!formdata.firstname.trim()) {
            newErrors.firstname = "First Name is required";
        }

        if (!formdata.lastname.trim()) {
            newErrors.lastname = "Last Name is required";
        }


        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Get old data from localStorage
        const oldData = JSON.parse(localStorage.getItem("user")) || [];

        // Add new user
        const mergedData = [...oldData, formdata];

        // Save updated data
        localStorage.setItem("user", JSON.stringify(mergedData));

        console.log(mergedData);

        // Reset form
        setFormdata({
            firstname: "",
            lastname: ""
        });

        setErrors({});

        // Redirect after saving
        navigate("/List");
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-1">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
                    User Form
                </h2>

                <p className="text-gray-500 text-center mb-6">
                    Enter your details
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* First Name */}
                    <div>
                        <label
                            htmlFor="firstname"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            First Name
                        </label>

                        <input
                            id="firstname"
                            type="text"
                            name="firstname"
                            value={formdata.firstname}
                            onChange={handleChange}
                            placeholder="Enter first name"
                            className={`w-full px-4 py-3 border rounded-lg outline-none 
                                focus:ring-2 transition
                                ${
                                    errors.firstname
                                        ? "border-red-500 focus:ring-red-500"
                                        : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                                }`}
                        />

                        {errors.firstname && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.firstname}
                            </p>
                        )}
                    </div>

                    {/* Last Name */}
                    <div>
                        <label
                            htmlFor="lastname"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Last Name
                        </label>

                        <input
                            id="lastname"
                            type="text"
                            name="lastname"
                            value={formdata.lastname}
                            onChange={handleChange}
                            placeholder="Enter last name"
                            className={`w-full px-4 py-3 border rounded-lg outline-none 
                                focus:ring-2 transition
                                ${
                                    errors.lastname
                                        ? "border-red-500 focus:ring-red-500"
                                        : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                                }`}
                        />

                        {errors.lastname && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.lastname}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 
                                   text-white font-semibold py-3 rounded-lg 
                                   transition duration-200 shadow-md 
                                   hover:shadow-lg"
                    >
                        Submit
                    </button>

                </form>
            </div>
        </div>
    );
};

export default Form;