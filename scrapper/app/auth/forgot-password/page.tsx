"use client";

import React from "react";
import AuthLayout from "../layout/layout";
import { Button, Form, Input } from "antd";

const page = () => {
  const onFinish = (values: any) => {
    console.log("Sign in data:", values);
  };
  return (
    <AuthLayout>
      <div className="text-center my-4 space-y-3">
        <h2 className="text-2xl text-white font-semibold">Forgot Password</h2>
        <p className="text-center">
          Enter your email address to recieve your password reset token
        </p>
      </div>

      <Form layout="vertical" onFinish={onFinish} className="w-full mb-6">
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Please enter your email" }]}
        >
          <Input size="large" placeholder="you@example.com" />
        </Form.Item>
        <Button
          htmlType="submit"
          type="primary"
          size="large"
          block
          className="mt-2"
        >
          Sign In
        </Button>
      </Form>
    </AuthLayout>
  );
};

export default page;
