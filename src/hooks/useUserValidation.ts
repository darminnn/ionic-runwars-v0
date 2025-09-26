import { useState } from 'react';

interface EditData {
    first_name: string;
    last_name: string;
    country: string;
    password: string;
    confirmPassword: string;
    photo_url: string;
}

const isoCountries = [
    "Afghanistan", "Åland Islands", "Albania", "Algeria", "American Samoa", "Andorra",
    "Angola", "Anguilla", "Antarctica", "Antigua and Barbuda", "Argentina", "Armenia",
    "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh",
    "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia",
    "Bonaire, Sint Eustatius and Saba", "Bosnia and Herzegovina", "Botswana", "Bouvet Island",
    "Brazil", "British Indian Ocean Territory", "Brunei Darussalam", "Bulgaria", "Burkina Faso",
    "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Cayman Islands", "Central African Republic",
    "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands", "Colombia", "Comoros",
    "Congo (Democratic Republic of the)", "Congo", "Cook Islands", "Costa Rica", "Côte d'Ivoire",
    "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia", "Denmark", "Djibouti", "Dominica",
    "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia",
    "Eswatini", "Ethiopia", "Falkland Islands [Malvinas]", "Faroe Islands", "Fiji", "Finland",
    "France", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia",
    "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe",
    "Guam", "Guatemala", "Guernsey", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard Island and McDonald Islands",
    "Holy See", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran (Islamic Republic of)",
    "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica", "Japan", "Jersey", "Jordan", "Kazakhstan",
    "Kenya", "Kiribati", "Korea (Democratic People's Republic of)", "Korea (Republic of)", "Kuwait", "Kyrgyzstan",
    "Lao People's Democratic Republic", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein",
    "Lithuania", "Luxembourg", "Macao", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali",
    "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico",
    "Micronesia (Federated States of)", "Moldova (Republic of)", "Monaco", "Mongolia", "Montenegro",
    "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands",
    "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "North Macedonia",
    "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea",
    "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar",
    "Réunion", "Romania", "Russian Federation", "Rwanda", "Saint Barthélemy", "Saint Helena, Ascension and Tristan da Cunha",
    "Saint Kitts and Nevis", "Saint Lucia", "Saint Martin (French part)", "Saint Pierre and Miquelon",
    "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia",
    "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Sint Maarten (Dutch part)",
    "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia and the South Sandwich Islands",
    "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Svalbard and Jan Mayen", "Sweden", "Switzerland",
    "Syrian Arab Republic", "Taiwan, Province of China", "Tajikistan", "Tanzania, United Republic of", "Thailand",
    "Timor-Leste", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan",
    "Turks and Caicos Islands", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom of Great Britain and Northern Ireland",
    "United States of America", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela (Bolivarian Republic of)", "Viet Nam",
    "Wallis and Futuna", "Western Sahara", "Yemen", "Zambia", "Zimbabwe"
];

export const useUserValidation = () => {
    const [validationError, setValidationError] = useState<string>('');

    const validateEditForm = (editData: EditData): boolean => {
        const { first_name, last_name, country, password, confirmPassword, photo_url } = editData;

        // Validar nombre (3-20 caracteres) si se proporciona
        if (first_name && (first_name.length < 3 || first_name.length > 20)) {
            setValidationError('El nombre debe tener entre 3 y 20 caracteres');
            return false;
        }

        // Validar apellido (3-20 caracteres) si se proporciona
        if (last_name && (last_name.length < 3 || last_name.length > 20)) {
            setValidationError('El apellido debe tener entre 3 y 20 caracteres');
            return false;
        }

        // Validar país si se proporciona
        if (country && !isoCountries.includes(country)) {
            setValidationError('El país no es válido');
            return false;
        }

        // Validar URL de foto si se proporciona
        if (photo_url && photo_url.trim()) {
            const urlPattern = /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i;
            if (!urlPattern.test(photo_url.trim())) {
                setValidationError('La URL de la foto debe ser válida y terminar en .jpg, .jpeg, .png, .gif o .webp');
                return false;
            }
        }

        // Validar contraseña si se proporciona
        if (password) {
            if (password.length < 8 || password.length > 20) {
                setValidationError('La contraseña debe tener entre 8 y 20 caracteres');
                return false;
            }

            if (!/[A-Z]/.test(password)) {
                setValidationError('La contraseña debe contener al menos una letra mayúscula');
                return false;
            }

            if (!/[a-z]/.test(password)) {
                setValidationError('La contraseña debe contener al menos una letra minúscula');
                return false;
            }

            if (!/[0-9]/.test(password)) {
                setValidationError('La contraseña debe contener al menos un número');
                return false;
            }

            if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
                setValidationError('La contraseña debe contener al menos un carácter especial');
                return false;
            }

            if (password !== confirmPassword) {
                setValidationError('Las contraseñas no coinciden');
                return false;
            }
        }

        setValidationError('');
        return true;
    };

    return {
        validateEditForm,
        validationError,
        clearValidationError: () => setValidationError('')
    };
};