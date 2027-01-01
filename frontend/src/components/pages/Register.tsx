import Heading from "../Heading.tsx";
import TextInput from "../TextInput.tsx";
import EmailInput from "../EmailInput.tsx";
import TextLabel from "../TextLabel.tsx";
import PasswordInput from "../PasswordInput.tsx";
import PrimaryButtonLarge from "../PrimaryButtonLarge.tsx";
import Line from "../Line.tsx";
import Hyperlink from "../Hyperlink.tsx";
import Error from "../Error.tsx";
import { useRef, useState } from "react";

export default function Register() {
  const username = useRef("");
  const email = useRef("");
  const password = useRef("");
  const password2 = useRef("");

  const [usernameError, setUsernameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [password2Error, setPassword2Error] = useState(false);

  function registerUser(userData: {
    username: string;
    email: string;
    password: string;
    password2: string;
  }) {
    const response = fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: userData.email,
        username: userData.username,
        password: userData.password,
      }),
    });
  }

  function onRegister() {
    const user = {
      username: username.current.value,
      email: email.current.value,
      password: password.current.value,
      password2: password2.current.value,
    };

    const inputUser = {
      username: user.username.trim(),
      email: user.email.trim(),
      password: user.password,
      password2: user.password2,
    };

    validateUsername(inputUser.username);
    validateEmail(inputUser.email);
    validatePassword(inputUser.password, inputUser.password2);

    if (!usernameError && !emailError && !passwordError && !password2Error) {
      registerUser(inputUser);
    }
  }

  function validateUsername(username: string) {
    const minLength = 3;
    const maxLength = 50;
    const allowedChars = /^[a-zA-Z0-9_]*$/;

    if (
      username.length < minLength ||
      username.length > maxLength ||
      !allowedChars.test(username)
    ) {
      setUsernameError(true);
    } else {
      setUsernameError(false);
    }
  }

  function validateEmail(email: string) {
    const minLength = 6;
    const maxLength = 100;
    const format = /^[\w\-.]+@([\w-]+\.)+[\w-]{2,}$/;

    if (email.length < minLength || email.length > maxLength || !format.test(email)) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
  }

  function validatePassword(password: string, password2: string) {
    const minLength = 8;
    const maxLength = 500;

    if (password.length < minLength || password.length > maxLength) {
      setPasswordError(true);
    } else {
      setPasswordError(false);
      if (password2 != password) {
        setPassword2Error(true);
      } else {
        setPassword2Error(false);
      }
    }
  }

  return (
    <>
      <div className="px-32 py-16">
        <Heading text="Sign Up" align="left" />
        <Line align="left" />
        <div className="mt-24 flex">
          <div>
            <TextLabel text="Username" />
            <TextInput placeholder="Enter your username" id="username-input" ref={username} />
            {usernameError && <Error type="username" id="username-error" />}
          </div>
          <div className="ml-8">
            <TextLabel text="E-mail" />
            <EmailInput placeholder="Enter your email" id="email-input" ref={email} />
            {emailError && <Error type="email" id="email-error" />}
          </div>
        </div>
        <div className="mt-20 flex">
          <div>
            <TextLabel text="Password" />
            <PasswordInput placeholder="Enter your password" id="password-input" ref={password} />
            {passwordError && <Error type="password" id="password-error" />}
          </div>
          <div className="ml-8">
            <TextLabel text="Verify Password" />
            <PasswordInput
              placeholder="Re-enter your password"
              id="password2-input"
              ref={password2}
            />
            {password2Error && <Error type="password2" id="password2-error" />}
          </div>
        </div>
      </div>
      <div className="px-32 py-[120px]">
        <div className="flex justify-end">
          <Hyperlink text="Already have an account?" linkTo="/login" />
          <div className="ml-8">
            <PrimaryButtonLarge label="Sign Up" onClick={onRegister} />
          </div>
        </div>
      </div>
    </>
  );
}
