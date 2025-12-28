import React, { useContext } from "react";
import {
  Button,
  Card,
  CardContent,
  Typography,
  Stack
} from "@mui/material";
import { FormContext } from "../context/FormContext";

const Review = () => {
  const { state, dispatch } = useContext(FormContext);

  const handleSubmit = () => {
    console.log("Submitted Data:", state.formData);
    alert("Form Submitted Successfully!");
    dispatch({ type: "RESET_FORM" });
  };

  return (
    <Card sx={{ maxWidth: 600, mx: "auto", mt: 5 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Review Details
        </Typography>

        {Object.entries(state.formData).map(([key, value]) => (
          <Typography key={key}>
            <strong>{key}:</strong> {value}
          </Typography>
        ))}

        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          <Button fullWidth onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Back
          </Button>
          <Button variant="contained" color="success" fullWidth onClick={handleSubmit}>
            Submit
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default Review;
