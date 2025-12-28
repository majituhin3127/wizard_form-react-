import React, { useContext, useState } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Stack
} from "@mui/material";
import * as yup from "yup";
import { FormContext } from "../context/FormContext";

const schema = yup.object({
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  address: yup.string().required("Address is required")
});

const Address = () => {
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
          Address Details
        </Typography>

        <TextField
          label="City"
          fullWidth
          margin="normal"
          value={state.formData.city}
          error={!!errors.city}
          helperText={errors.city}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "city", value: e.target.value })
          }
        />

        <TextField
          label="State"
          fullWidth
          margin="normal"
          value={state.formData.state}
          error={!!errors.state}
          helperText={errors.state}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "state", value: e.target.value })
          }
        />

        <TextField
          label="Full Address"
          multiline
          rows={3}
          fullWidth
          margin="normal"
          value={state.formData.address}
          error={!!errors.address}
          helperText={errors.address}
          onChange={e =>
            dispatch({ type: "UPDATE_FIELD", field: "address", value: e.target.value })
          }
        />

        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          <Button fullWidth onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </Button>
          <Button variant="contained" fullWidth onClick={handleNext}>
            Next
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default Address;
