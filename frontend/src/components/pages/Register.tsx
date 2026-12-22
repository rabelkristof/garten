import Heading from "../Heading.tsx";
import TextInput from "../TextInput.tsx";
import EmailInput from "../EmailInput.tsx";
import TextLabel from "../TextLabel.tsx";
import PasswordInput from "../PasswordInput.tsx";
import PrimaryButtonLarge from "../PrimaryButtonLarge.tsx";
import Line from "../Line.tsx";
import Hyperlink from "../Hyperlink.tsx";
import { useRef } from "react";

export default function Register() {
  const username = useRef("");
  const email = useRef("");
  const password = useRef("");
  const password2 = useRef("");

  function registerUser(userData: {
    username: string;
    email: string;
    password: string;
    password2: string;
  }) {
    console.log(userData.username, userData.email, userData.password, userData.password2);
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

    registerUser(inputUser);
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
      console.log("username failed");
    } else {
      console.log("username success");
    }
  }

  function validateEmail(email: string) {
    const minLength = 6;
    const maxLength = 100;
    const format = /^[\w\-.]+@([\w-]+\.)+[\w-]{2,}$/;

    if (email.length < minLength || email.length > maxLength || !format.test(email)) {
      console.log("email failed");
    } else {
      console.log("email success");
    }
  }

  function validatePassword(password: string, password2: string) {
    const minLength = 8;
    const maxLength = 500;

    if (password.length < minLength || password.length > maxLength) {
      console.log("password failed");
    } else {
      if (password2 != password) {
        console.log("password does not match");
      } else {
        console.log("password success");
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
          </div>
          <div className="ml-8">
            <TextLabel text="E-mail" />
            <EmailInput placeholder="Enter your email" id="email-input" ref={email} />
          </div>
        </div>
        <div className="mt-20 flex">
          <div>
            <TextLabel text="Password" />
            <PasswordInput placeholder="Enter your password" id="password-input" ref={password} />
          </div>
          <div className="ml-8">
            <TextLabel text="Verify Password" />
            <PasswordInput
              placeholder="Re-enter your password"
              id="password2-input"
              ref={password2}
            />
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
