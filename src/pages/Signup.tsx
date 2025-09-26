import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonToast,
  IonText,
  IonSpinner,
  IonSelect,
  IonSelectOption
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Signup.css';

const Signup: React.FC = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    country: '',
    password: '',
    confirmPassword: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { signup } = useAuth();
  const history = useHistory();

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

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    const { first_name, last_name, username, email, country, password, confirmPassword } = formData;

    // Validar campos requeridos
    if (!first_name || !last_name || !username || !email || !country || !password || !confirmPassword) {
      setToastMessage('Por favor completa todos los campos');
      return false;
    }

    // Validar nombre (3-20 caracteres)
    if (first_name.length < 3) {
      setToastMessage('El nombre debe tener al menos 3 caracteres');
      return false;
    }
    if (first_name.length > 20) {
      setToastMessage('El nombre no debe exceder los 20 caracteres');
      return false;
    }

    // Validar apellido (3-20 caracteres)
    if (last_name.length < 3) {
      setToastMessage('El apellido debe tener al menos 3 caracteres');
      return false;
    }
    if (last_name.length > 20) {
      setToastMessage('El apellido no debe exceder los 20 caracteres');
      return false;
    }

    // Validar username (3-20 caracteres)
    if (username.length < 3) {
      setToastMessage('El nombre de usuario debe tener al menos 3 caracteres');
      return false;
    }
    if (username.length > 20) {
      setToastMessage('El usuario no debe exceder los 20 caracteres');
      return false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setToastMessage('El correo electrónico no es válido');
      return false;
    }

    // Validar país
    if (!isoCountries.includes(country)) {
      setToastMessage('El país no es válido');
      return false;
    }

    // Validar contraseña (8-20 caracteres)
    if (password.length < 8) {
      setToastMessage('La contraseña debe tener al menos 8 caracteres');
      return false;
    }
    if (password.length > 20) {
      setToastMessage('La contraseña no debe exceder los 20 caracteres');
      return false;
    }

    // Validar mayúscula
    if (!/[A-Z]/.test(password)) {
      setToastMessage('La contraseña debe contener al menos una letra mayúscula');
      return false;
    }

    // Validar minúscula
    if (!/[a-z]/.test(password)) {
      setToastMessage('La contraseña debe contener al menos una letra minúscula');
      return false;
    }

    // Validar número
    if (!/[0-9]/.test(password)) {
      setToastMessage('La contraseña debe contener al menos un número');
      return false;
    }

    // Validar carácter especial
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      setToastMessage('La contraseña debe contener al menos un carácter especial');
      return false;
    }

    // Validar confirmación de contraseña
    if (password !== confirmPassword) {
      setToastMessage('Las contraseñas no coinciden');
      return false;
    }

    return true;
  };

  const handleSignup = async () => {
    if (!validateForm()) {
      setShowToast(true);
      return;
    }

    setIsLoading(true);
    const { confirmPassword, ...signupData } = formData;
    const result = await signup(signupData);
    setIsLoading(false);

    if (result.success) {
      history.replace('/inicio');
    } else {
      setToastMessage(result.message || 'Error al crear la cuenta. Inténtalo de nuevo.');
      setShowToast(true);
    }
  };

  const goToLogin = () => {
    history.push('/login');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Crear Cuenta</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div className="signup-container">
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Únete a nosotros</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonItem>
                <IonLabel position="stacked">Nombre</IonLabel>
                <IonInput
                  value={formData.first_name}
                  onIonInput={(e) => handleInputChange('first_name', e.detail.value!)}
                  placeholder="Tu nombre"
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Apellido</IonLabel>
                <IonInput
                  value={formData.last_name}
                  onIonInput={(e) => handleInputChange('last_name', e.detail.value!)}
                  placeholder="Tu apellido"
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Nombre de usuario</IonLabel>
                <IonInput
                  value={formData.username}
                  onIonInput={(e) => handleInputChange('username', e.detail.value!)}
                  placeholder="Elige un nombre de usuario"
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Email</IonLabel>
                <IonInput
                  type="email"
                  value={formData.email}
                  onIonInput={(e) => handleInputChange('email', e.detail.value!)}
                  placeholder="tu@email.com"
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">País</IonLabel>
                <IonSelect
                  value={formData.country}
                  onIonChange={(e) => handleInputChange('country', e.detail.value)}
                  placeholder="Selecciona tu país"
                >
                  {isoCountries.map((country: string) => (
                    <IonSelectOption key={country} value={country}>
                      {country}
                    </IonSelectOption>
                  ))}
                </IonSelect>
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Contraseña</IonLabel>
                <IonInput
                  type="password"
                  value={formData.password}
                  onIonInput={(e) => handleInputChange('password', e.detail.value!)}
                  placeholder="8-20 caracteres, mayús, minús, número y símbolo"
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Confirmar Contraseña</IonLabel>
                <IonInput
                  type="password"
                  value={formData.confirmPassword}
                  onIonInput={(e) => handleInputChange('confirmPassword', e.detail.value!)}
                  placeholder="Repite tu contraseña"
                />
              </IonItem>

              <IonButton
                expand="full"
                onClick={handleSignup}
                disabled={isLoading}
                className="ion-margin-top"
              >
                {isLoading ? <IonSpinner name="crescent" /> : 'Crear Cuenta'}
              </IonButton>

              <div className="login-link ion-text-center ion-margin-top">
                <IonText>
                  ¿Ya tienes cuenta?{' '}
                  <IonButton fill="clear" onClick={goToLogin}>
                    Inicia sesión aquí
                  </IonButton>
                </IonText>
              </div>
            </IonCardContent>
          </IonCard>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          color="danger"
        />
      </IonContent>
    </IonPage>
  );
};

export default Signup;
