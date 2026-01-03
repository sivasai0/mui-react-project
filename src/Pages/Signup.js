import { TextField, Button, Grid } from "@mui/material";
import { useState } from "react";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    if (/\d/.test(name)) return alert("Name cannot have numbers");
    if (!email.endsWith("@gmail.com")) return alert("Invalid email address");
    if (password.length < 8) return alert("Password must be 8 characters");
    alert("Signup successful");
  };

  return (
    <Grid style={{ width: 300, margin: "40px auto" }}>
      <h3>Sign Up</h3>

      <TextField label="Name" fullWidth onChange={(e) => setName(e.target.value)} sx={{ mb: 2 }} />
      <TextField label="Email" fullWidth onChange={(e) => setEmail(e.target.value)} sx={{ mb: 2 }} />
      <TextField label="Password" type="password" fullWidth onChange={(e) => setPassword(e.target.value)} sx={{ mb: 2 }} />

      <Button fullWidth variant="contained" onClick={submit}>
        Create Account
      </Button>
    </Grid>
  );
};

export default Signup;
