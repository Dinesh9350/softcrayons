"use client";
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const Contact = () => {
  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is Required"),
    lastName: Yup.string().required("Last Name is Required"),
    email: Yup.string().email("Invalid email").required("Email is Required"),
    phone: Yup.string().required("Phone Number is Required"),
    message: Yup.string().required("Message is Required"),
  });

  return (
    <section className="bg-[#FFF5F1] py-12 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8 flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-1/2">
          <iframe
            className="w-full h-[350px] md:h-full rounded-lg"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56056.53327216091!2d77.23724234863278!3d28.58377300000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce57745d3e6a7%3A0xae4330d49c8c8830!2sSoftcrayons%20Tech%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1773934928273!5m2!1sen!2sin"
            loading="lazy"
          />
        </div>

        <div className="w-full lg:w-1/2">
          <h2 className="text-2xl md:text-3xl font-bold text-[#21528F] mb-2">
            Book Free Demo Class
          </h2>
          <p className="text-gray-500 mb-6 text-sm">
            Let's align our constellations! Reach out and let the magic of
            collaboration illuminate our skies.
          </p>

          <Formik
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              phone: "",
              message: "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              const subject = "Demo Request";

              const body = `
                Name: ${values.firstName} ${values.lastName}
                Email: ${values.email}
                Phone: ${values.phone}

                Message:
                ${values.message}
              `;

              const mailtoLink = `mailto:dineshsingh9350@gmail.com?subject=${encodeURIComponent(
                subject,
              )}&body=${encodeURIComponent(body)}`;

              window.location.href = mailtoLink;
            }}
          >
            {() => (
              <Form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Field
                      name="lastName"
                      placeholder="Last Name"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    />
                    <ErrorMessage
                      name="lastName"
                      className="text-red-500 text-xs"
                      component="p"
                    />
                  </div>

                  <div>
                    <Field
                      name="firstName"
                      placeholder="First Name"
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    />
                    <ErrorMessage
                      name="firstName"
                      className="text-red-500 text-xs"
                      component="p"
                    />
                  </div>
                </div>

                <div>
                  <Field
                    name="email"
                    placeholder="Email"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <ErrorMessage
                    name="email"
                    className="text-red-500 text-xs"
                    component="p"
                  />
                </div>

                <div>
                  <Field
                    name="phone"
                    placeholder="Phone Number"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <ErrorMessage
                    name="phone"
                    className="text-red-500 text-xs"
                    component="p"
                  />
                </div>

                <div>
                  <Field
                    as="textarea"
                    name="message"
                    placeholder="Message"
                    rows={4}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <ErrorMessage
                    name="message"
                    className="text-red-500 text-xs"
                    component="p"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#21528F] text-white py-3 rounded-md font-medium hover:opacity-90 transition"
                >
                  Start Your Journey 🚀
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </section>
  );
};

export default Contact;
