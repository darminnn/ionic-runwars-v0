import React from 'react';
import {
    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon,
    IonSpinner,
    IonAvatar,
    IonText
} from '@ionic/react';
import { checkmark, close } from 'ionicons/icons';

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

interface EditData {
    first_name: string;
    last_name: string;
    country: string;
    password: string;
    confirmPassword: string;
    photo_url: string;
}

interface UserEditFormProps {
    editData: EditData;
    isLoading: boolean;
    onInputChange: (field: string, value: string) => void;
    onSave: () => void;
    onCancel: () => void;
}

const UserEditForm: React.FC<UserEditFormProps> = ({
    editData,
    isLoading,
    onInputChange,
    onSave,
    onCancel
}) => {
    return (
        <>
            <IonItem>
                <IonLabel position="stacked">Nombre</IonLabel>
                <IonInput
                    value={editData.first_name}
                    onIonInput={(e) => onInputChange('first_name', e.detail.value!)}
                    placeholder="Tu nombre"
                />
            </IonItem>

            <IonItem>
                <IonLabel position="stacked">Apellido</IonLabel>
                <IonInput
                    value={editData.last_name}
                    onIonInput={(e) => onInputChange('last_name', e.detail.value!)}
                    placeholder="Tu apellido"
                />
            </IonItem>

            <IonItem>
                <IonLabel position="stacked">País</IonLabel>
                <IonSelect
                    value={editData.country}
                    onIonChange={(e) => onInputChange('country', e.detail.value)}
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
                <IonLabel position="stacked">Foto de Perfil (URL)</IonLabel>
                <IonInput
                    value={editData.photo_url}
                    onIonInput={(e) => onInputChange('photo_url', e.detail.value!)}
                    placeholder="https://ejemplo.com/tu-foto.jpg"
                />
            </IonItem>

            {editData.photo_url && (
                <IonItem>
                    <IonLabel>
                        <IonText color="medium">
                            <p>Vista previa:</p>
                        </IonText>
                        <div style={{ display: 'flex', alignItems: 'center', marginTop: '8px' }}>
                            <IonAvatar style={{ width: '60px', height: '60px', marginRight: '12px' }}>
                                <img
                                    src={editData.photo_url}
                                    alt="Vista previa"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${editData.first_name}+${editData.last_name}&background=667eea&color=ffffff`;
                                    }}
                                />
                            </IonAvatar>
                            <IonText color="medium">
                                <p>Así se verá tu foto de perfil</p>
                            </IonText>
                        </div>
                    </IonLabel>
                </IonItem>
            )}

            <IonItem>
                <IonLabel position="stacked">Nueva Contraseña (opcional)</IonLabel>
                <IonInput
                    type="password"
                    value={editData.password}
                    onIonInput={(e) => onInputChange('password', e.detail.value!)}
                    placeholder="8-20 caracteres, mayús, minús, número y símbolo"
                />
            </IonItem>

            <IonItem>
                <IonLabel position="stacked">Confirmar Nueva Contraseña</IonLabel>
                <IonInput
                    type="password"
                    value={editData.confirmPassword}
                    onIonInput={(e) => onInputChange('confirmPassword', e.detail.value!)}
                    placeholder="Repite la nueva contraseña"
                />
            </IonItem>

            <div className="ion-margin-top">
                <IonButton
                    expand="full"
                    onClick={onSave}
                    disabled={isLoading}
                    color="success"
                >
                    {isLoading ? <IonSpinner name="crescent" /> : (
                        <>
                            <IonIcon icon={checkmark} slot="start" />
                            Guardar Cambios
                        </>
                    )}
                </IonButton>

                <IonButton
                    expand="full"
                    fill="outline"
                    onClick={onCancel}
                    disabled={isLoading}
                    className="ion-margin-top"
                >
                    <IonIcon icon={close} slot="start" />
                    Cancelar
                </IonButton>
            </div>
        </>
    );
};

export default UserEditForm;