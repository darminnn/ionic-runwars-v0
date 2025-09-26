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
  IonSpinner
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Login.css';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const history = useHistory();

  const validateLogin = () => {
    if (!email || !password) {
      setToastMessage('Por favor completa todos los campos');
      return false;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setToastMessage('El correo electrónico no es válido');
      return false;
    }

    return true;
  };

  const handleLogin = async () => {
    if (!validateLogin()) {
      setShowToast(true);
      return;
    }

    setIsLoading(true);
    const result = await login(email, password);
    setIsLoading(false);

    if (result.success) {
      history.replace('/inicio');
    } else {
      setToastMessage(result.message || 'Email o contraseña incorrectos');
      setShowToast(true);
    }
  };

  const goToSignup = () => {
    history.push('/signup');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Iniciar Sesión</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">
        <div className="login-container">
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Bienvenido</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonItem>
                <IonLabel position="stacked">Email</IonLabel>
                <IonInput
                  type="email"
                  value={email}
                  onIonInput={(e) => setEmail(e.detail.value!)}
                  placeholder="Introduce tu email"
                />
              </IonItem>

              <IonItem>
                <IonLabel position="stacked">Contraseña</IonLabel>
                <IonInput
                  type="password"
                  value={password}
                  onIonInput={(e) => setPassword(e.detail.value!)}
                  placeholder="Introduce tu contraseña"
                />
              </IonItem>

              <IonButton
                expand="full"
                onClick={handleLogin}
                disabled={isLoading}
                className="ion-margin-top"
              >
                {isLoading ? <IonSpinner name="crescent" /> : 'Iniciar Sesión'}
              </IonButton>

              <div className="signup-link ion-text-center ion-margin-top">
                <IonText>
                  ¿No tienes cuenta?{' '}
                  <IonButton fill="clear" onClick={goToSignup}>
                    Regístrate aquí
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

export default Login;
