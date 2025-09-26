import React, { useEffect, useState } from 'react';
import {
    IonContent,
    IonHeader,
    IonPage,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonButton,
    IonIcon,
    IonToast,
    IonSpinner,
    IonAvatar,
    IonItem,
    IonLabel,
    IonList,
    IonModal,
    IonText
} from '@ionic/react';
import {
    logOut,
    settings,
    chevronForward,
    heart,
    language,
    location,
    tv,
    trash,
    time
} from 'ionicons/icons';
import { useAuth } from '../contexts/AuthContext';
import { useHistory } from 'react-router-dom';
import { useUserValidation } from '../hooks/useUserValidation';
import UserEditForm from '../components/UserEditForm';
import '../styles/Profile.css';

const Profile: React.FC = () => {
    const { user, logout, fetchCurrentUser, updateUser } = useAuth();
    const history = useHistory();
    const { validateEditForm, validationError } = useUserValidation();

    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastColor, setToastColor] = useState<'success' | 'danger'>('success');

    const [editData, setEditData] = useState({
        first_name: '',
        last_name: '',
        country: '',
        password: '',
        confirmPassword: '',
        photo_url: ''
    });

    useEffect(() => {
        console.log('Profile component mounted, fetching current user...');
        fetchCurrentUser();
    }, []);

    useEffect(() => {
        if (user) {
            console.log('User data updated in profile:', user);
            setEditData({
                first_name: user.first_name || '',
                last_name: user.last_name || '',
                country: user.country || '',
                password: '',
                confirmPassword: '',
                photo_url: user.photo_url || ''
            });
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        history.replace('/login');
    };

    const handleInputChange = (field: string, value: string) => {
        setEditData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSaveChanges = async () => {
        if (!validateEditForm(editData)) {
            setToastMessage(validationError);
            setToastColor('danger');
            setShowToast(true);
            return;
        }

        setIsLoading(true);

        const updateData: any = {};
        if (editData.first_name.trim()) updateData.first_name = editData.first_name.trim();
        if (editData.last_name.trim()) updateData.last_name = editData.last_name.trim();
        if (editData.country) updateData.country = editData.country;
        if (editData.password.trim()) updateData.password = editData.password.trim();
        if (editData.photo_url.trim()) updateData.photo_url = editData.photo_url.trim();

        const result = await updateUser(updateData);
        setIsLoading(false);

        if (result.success) {
            setIsEditing(false);
            setToastMessage(result.message || 'Perfil actualizado correctamente');
            setToastColor('success');
            setEditData(prev => ({ ...prev, password: '', confirmPassword: '' }));
        } else {
            setToastMessage(result.message || 'Error al actualizar el perfil');
            setToastColor('danger');
        }
        setShowToast(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        if (user) {
            setEditData({
                first_name: user.first_name || '',
                last_name: user.last_name || '',
                country: user.country || '',
                password: '',
                confirmPassword: '',
                photo_url: user.photo_url || ''
            });
        }
    };

    if (!user) {
        return (
            <IonPage>
                <IonContent className="ion-padding">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                        <IonSpinner name="crescent" />
                    </div>
                </IonContent>
            </IonPage>
        );
    }

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Mi Perfil</IonTitle>
                    <IonButton
                        slot="end"
                        fill="clear"
                        onClick={() => setIsEditing(true)}
                    >
                        <IonIcon icon={settings} />
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen className="ion-padding">
                <div className="profile-container">
                    {/* Header del perfil con avatar y info básica */}
                    <IonCard className="profile-header-card">
                        <IonCardContent>
                            <div className="profile-header">
                                <IonAvatar className="profile-avatar">
                                    <img
                                        src={user.photo_url || `https://ui-avatars.com/api/?name=${user.first_name}+${user.last_name}&background=667eea&color=ffffff`}
                                        alt="Profile"
                                    />
                                </IonAvatar>
                                <div className="profile-info">
                                    <IonText>
                                        <h2 className="profile-name">{user.first_name} {user.last_name}</h2>
                                    </IonText>
                                    <IonText color="medium">
                                        <p className="profile-email">@{user.username}</p>
                                    </IonText>
                                    <IonText color="medium">
                                        <p className="profile-email">{user.email}</p>
                                    </IonText>
                                </div>
                            </div>
                            <IonButton
                                expand="block"
                                fill="outline"
                                className="edit-profile-button"
                                onClick={() => setIsEditing(true)}
                            >
                                Editar Perfil
                            </IonButton>
                        </IonCardContent>
                    </IonCard>

                    {/* Lista de opciones del perfil
                    <IonCard className="profile-options-card">
                        <IonList>
                            <IonItem button>
                                <IonIcon icon={location} slot="start" color="medium" />
                                <IonLabel>
                                    <h3>Ubicación</h3>
                                    <p>{user.country}</p>
                                </IonLabel>
                                <IonIcon icon={chevronForward} slot="end" color="medium" />
                            </IonItem>

                        </IonList>
                    </IonCard> */}

                    {/* Logout */}
                    <IonCard className="logout-card">
                        <IonList>
                            <IonItem button onClick={handleLogout}>
                                <IonIcon icon={logOut} slot="start" color="danger" />
                                <IonLabel color="danger">Cerrar Sesión</IonLabel>
                                <IonIcon icon={chevronForward} slot="end" color="medium" />
                            </IonItem>
                        </IonList>
                    </IonCard>

                    {/* Version info */}
                    <div className="version-info">
                        <IonText color="medium">
                            <p>App Version 0.1.0</p>
                        </IonText>
                    </div>
                </div>

                {/* Modal para editar perfil */}
                <IonModal isOpen={isEditing} onDidDismiss={() => setIsEditing(false)}>
                    <IonHeader>
                        <IonToolbar>
                            <IonTitle>Editar Perfil</IonTitle>
                            <IonButton
                                slot="end"
                                fill="clear"
                                onClick={() => setIsEditing(false)}
                            >
                                Cancelar
                            </IonButton>
                        </IonToolbar>
                    </IonHeader>
                    <IonContent className="ion-padding">
                        <UserEditForm
                            editData={editData}
                            isLoading={isLoading}
                            onInputChange={handleInputChange}
                            onSave={handleSaveChanges}
                            onCancel={() => setIsEditing(false)}
                        />
                    </IonContent>
                </IonModal>

                <IonToast
                    isOpen={showToast}
                    onDidDismiss={() => setShowToast(false)}
                    message={toastMessage}
                    duration={3000}
                    color={toastColor}
                />
            </IonContent>
        </IonPage>
    );
};

export default Profile;
