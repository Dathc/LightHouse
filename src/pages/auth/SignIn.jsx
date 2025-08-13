import logo from './assets/logo.png';
import styles from './auth.module.css';
import LoginForm from './LoginForm/LoginForm';

function SignIn() {
    return (
        <section className={`${styles.container} ${styles.loginSection}`}>
            <img src={logo} alt="logo" />
            <LoginForm />
        </section>
    );
}

export default SignIn;