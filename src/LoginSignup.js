import React, { useState } from "react";
import styled from "styled-components";

const Container = styled.div`
  max-width: 400px;
  margin: 40px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Header = styled.h2`
  text-align: center;
  margin-bottom: 20px;
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px 10px;
  font-size: 14px;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background-color: ${(props) => (props.disabled ? "#aaa" : "#007bff")};
  border: none;
  border-radius: 4px;
  color: white;
  font-weight: 600;
  font-size: 16px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  margin-top: ${(props) => (props.marginTop ? props.marginTop : "0")};
`;

const SwitchText = styled.div`
  margin-top: 15px;
  text-align: center;
  cursor: pointer;
  color: #007bff;
  text-decoration: underline;
`;

const ErrorText = styled.div`
  color: red;
  font-size: 12px;
  margin-top: 5px;
`;

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);

  // Signup form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [signUpUsername, setSignUpUsername] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState("");

  // Login form states
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Simulate sending OTP
  const sendOtp = () => {
    if (!/^\d{10}$/.test(mobileNumber)) {
      setOtpError("Enter a valid 10-digit mobile number.");
      return;
    }
    setOtpError("");
    setOtpSent(true);
    setOtpVerified(false);
    setOtpInput("");
    alert(`OTP sent to +91-${mobileNumber} (Simulated: Use 123456 as OTP)`);
  };

  // Verify OTP (fixed OTP '123456')
  const verifyOtp = () => {
    if (otpInput === "123456") {
      setOtpVerified(true);
      setOtpError("");
      alert("OTP verified successfully. You can complete signup now.");
    } else {
      setOtpError("Invalid OTP. Please try again.");
      setOtpVerified(false);
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!otpVerified) {
      alert("Please verify your mobile number with OTP first.");
      return;
    }
    alert(`Signup successful for user: ${signUpUsername}`);
    resetSignupForm();
    setIsLogin(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Login attempted for user: ${loginUsername}`);
  };

  const resetSignupForm = () => {
    setFirstName("");
    setLastName("");
    setSignUpUsername("");
    setSignUpPassword("");
    setMobileNumber("");
    setOtpSent(false);
    setOtpInput("");
    setOtpVerified(false);
    setOtpError("");
  };

  return (
    <Container>
      {isLogin ? (
        <>
          <Header>Login</Header>
          <form onSubmit={handleLogin}>
            <FormGroup>
              <Label>Username</Label>
              <Input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Password</Label>
              <Input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </FormGroup>
            <Button type="submit">Login</Button>
          </form>
          <SwitchText
            onClick={() => {
              resetSignupForm();
              setIsLogin(false);
            }}
          >
            Don't have an account? Sign up
          </SwitchText>
        </>
      ) : (
        <>
          <Header>Sign Up</Header>
          <form onSubmit={handleSignup}>
            <FormGroup>
              <Label>First Name</Label>
              <Input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Last Name</Label>
              <Input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Username</Label>
              <Input
                type="text"
                value={signUpUsername}
                onChange={(e) => setSignUpUsername(e.target.value)}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Password</Label>
              <Input
                type="password"
                value={signUpPassword}
                onChange={(e) => setSignUpPassword(e.target.value)}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label>Mobile Number</Label>
              <Input
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                maxLength={10}
                disabled={otpSent && !otpVerified}
                required
              />
              <Button
                type="button"
                onClick={sendOtp}
                disabled={otpSent && !otpVerified}
                marginTop="8px"
              >
                {otpSent ? "OTP Sent" : "Send OTP"}
              </Button>
              {otpError && <ErrorText>{otpError}</ErrorText>}
            </FormGroup>

            {otpSent && !otpVerified && (
              <FormGroup>
                <Label>Enter OTP</Label>
                <Input
                  type="text"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  maxLength={6}
                  required
                />
                <Button type="button" onClick={verifyOtp} marginTop="8px">
                  Verify OTP
                </Button>
                {otpError && <ErrorText>{otpError}</ErrorText>}
              </FormGroup>
            )}

            <Button type="submit" disabled={!otpVerified} marginTop="12px">
              Sign Up
            </Button>
          </form>
          <SwitchText
            onClick={() => {
              resetSignupForm();
              setIsLogin(true);
            }}
          >
            Already have an account? Login
          </SwitchText>
        </>
      )}
    </Container>
  );
};

export default LoginSignup;
