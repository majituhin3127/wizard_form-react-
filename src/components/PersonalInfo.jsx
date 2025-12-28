import React, { useContext, useState } from "react";
import {
  TextField,
  Button,
  MenuItem,
  Card,
  CardContent,
  Typography,
  Box
} from "@mui/material";
import * as yup from "yup";
import { FormContext } from "../context/FormContext";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email().required("Email is required"),
  age: yup.number().required("Age is required"),
  gender: yup.string().required("Gender is required"),
  hobby: yup.string().required("Hobby is required")
});

const PersonalInfo = () => {
  const { state, dispatch } = useContext(FormContext);
  const [errors, setErrors] = useState({});

  const handleNext = async () => {
    try {
      await schema.validate(state.formData, { abortEarly: false });
      dispatch({ type: "NEXT_STEP" });
    } catch (err) {
      const newErrors = {};
      err.inner.forEach(e => (newErrors[e.path] = e.message));
      setErrors(newErrors);
    }
  };

  return (
    
    <Card sx={{ maxWidth: 600, mx: "auto", mt: 5 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Personal Information
        </Typography>

        <TextField
          label="Name"
          fullWidth
          margin="normal"
          value={state.formData.name}
          error={!!errors.name}
          helperText={errors.name}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "name", value: e.target.value })
          }
        />

        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={state.formData.email}
          error={!!errors.email}
          helperText={errors.email}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "email", value: e.target.value })
          }
        />

        <TextField
          label="Age"
          type="number"
          fullWidth
          margin="normal"
          value={state.formData.age}
          error={!!errors.age}
          helperText={errors.age}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "age", value: e.target.value })
          }
        />

        <TextField
          select
          label="Gender"
          fullWidth
          margin="normal"
          value={state.formData.gender}
          error={!!errors.gender}
          helperText={errors.gender}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "gender", value: e.target.value })
          }
        >
          <MenuItem value="Male">Male</MenuItem>
          <MenuItem value="Female">Female</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>

        <TextField
          label="Hobby"
          fullWidth
          margin="normal"
          value={state.formData.hobby}
          error={!!errors.hobby}
          helperText={errors.hobby}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "hobby", value: e.target.value })
          }
        />

        <Button variant="contained" fullWidth sx={{ mt: 3 }} onClick={handleNext}>
          Next
        </Button>
      </CardContent>
    </Card>
    
  );
};

export default PersonalInfo;
