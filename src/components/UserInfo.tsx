import React from 'react';
import {
    IonItem,
    IonLabel,
    IonIcon,
    IonButton
} from '@ionic/react';
import { person, mail, flag, at, create } from 'ionicons/icons';

interface User {
    id: string;
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    country: string;
    photo_url?: string;
}

interface UserInfoProps {
    user: User;
    onEditClick: () => void;
}

const UserInfo: React.FC<UserInfoProps> = ({ user, onEditClick }) => {
    return (
        <>
            <IonItem>
                <IonIcon icon={person} slot="start" />
                <IonLabel>
                    <h3>Nombre</h3>
                    <p>{user.first_name} {user.last_name}</p>
                </IonLabel>
            </IonItem>

            <IonItem>
                <IonIcon icon={at} slot="start" />
                <IonLabel>
                    <h3>Usuario</h3>
                    <p>@{user.username}</p>
                </IonLabel>
            </IonItem>

            <IonItem>
                <IonIcon icon={mail} slot="start" />
                <IonLabel>
                    <h3>Email</h3>
                    <p>{user.email}</p>
                </IonLabel>
            </IonItem>

            <IonItem>
                <IonIcon icon={flag} slot="start" />
                <IonLabel>
                    <h3>País</h3>
                    <p>{user.country}</p>
                </IonLabel>
            </IonItem>

            <IonButton
                expand="full"
                fill="outline"
                onClick={onEditClick}
                className="ion-margin-top"
            >
                <IonIcon icon={create} slot="start" />
                Editar Perfil
            </IonButton>
        </>
    );
};

export default UserInfo;