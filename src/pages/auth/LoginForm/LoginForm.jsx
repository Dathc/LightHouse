import { useState } from 'react';
import styles from './LoginForm.module.css';

function LoginForm() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');

    const isValid = login.trim() !== '' && password.trim() !== '';

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isValid) return;
        console.log('Логин:', login);
        console.log('Пароль:', password);
        // здесь логика отрпавки данный в кейклоак
    };

    return (
        <form onSubmit={handleSubmit} className={styles.loginForm}>
            <div className={styles.loginField}>
                <input
                    type="text"
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    required
                    placeholder='Почта'
                />
            </div>
            <div className={styles.loginField}>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder='Пароль'
                />
            </div>
            <div className={styles.forgotPasswordWrapper}>
                <a href="/forgot-password" className={styles.forgotPasswordLink}>
                    Забыли пароль?
                </a>
            </div>
            <button
                type="submit"
                className={`${styles.button} ${isValid ? styles.buttonActive : styles.buttonDisabled}`}
                disabled={!isValid}
            >
                Войти
            </button>
        </form>
    );
}

export default LoginForm;
