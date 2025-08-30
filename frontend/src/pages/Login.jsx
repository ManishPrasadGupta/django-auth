import React from 'react'
import LoginForm from '../components/LoginForm';

const Login = () => {
  return (
    <LoginForm route="/api/token/" method="login" />
  )
}

export default Login;