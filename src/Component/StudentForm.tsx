import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { encryptData } from "../utils/crypto";
import { Student } from "../App";

type Props = { onCreated?: () => void };

const StudentForm: React.FC<Props> = ({ onCreated }) => {
  const initialValues: Student = {
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "male",
    address: "",
    course: "",
    password: "",
  };

  const schema = Yup.object().shape({
    fullName: Yup.string().required("Required"),
    email: Yup.string().email("Invalid").required("Required"),
    phone: Yup.string().required("Required"),
    password: Yup.string().min(4).required("Required"),
  });

  const handleSubmit = async (values: Student, { resetForm }: any) => {
    try {
      const payload = { ...values, password: encryptData(values.password) };
      await axios.post("http://localhost:4000/students", payload);
      resetForm();
      onCreated && onCreated();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Register Student</h3>
      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {() => (
          <Form>
            <label>Full Name</label>
            <Field name="fullName" />
            <ErrorMessage name="fullName" component="div" style={{ color: "red" }} />

            <label>Email</label>
            <Field name="email" type="email" />
            <ErrorMessage name="email" component="div" style={{ color: "red" }} />

            <label>Phone</label>
            <Field name="phone" />

            <label>Date of Birth</label>
            <Field name="dob" type="date" />

            <label>Gender</label>
            <Field as="select" name="gender">
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Field>

            <label>Address</label>
            <Field name="address" />

            <label>Course</label>
            <Field name="course" />

            <label>Password</label>
            <Field name="password" type="password" />
            <ErrorMessage
              name="password"
              component="div"
              style={{ color: "red" }}
            />

            <button type="submit">Create</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default StudentForm;
