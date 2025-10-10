"use client";

import CardWrapper from "@/app/components/global/CardWrapper";
import { Button, Checkbox, Form, Input } from "antd";
import { LogIn } from "lucide-react";
import Link from "next/link";
import AuthLayout from "../layout/layout";

const SignInPage = () => {
  const onFinish = (values: any) => {
    console.log("Sign in data:", values);
  };

  return (
    <AuthLayout>
      <div className="w-full space-y-4">
        <div className="text-center">
          <h2 className="text-3xl font-semibold mb-2 text-gray-200">
            Welcome Back
          </h2>
          <p className="">Sign in to access your dashboard.</p>
        </div>

        <Form layout="vertical" onFinish={onFinish} className="w-full !mt-4">
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please enter your email" }]}
          >
            <Input size="large" placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password" }]}
          >
            <Input.Password
              size="large"
              placeholder="********"
              className="!bg-transparent"
            />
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

        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-2">
            <Checkbox />
            <p className="">Remember Me</p>
          </div>

          <Link href={"/auth/forgot-password"}>Forgot Password</Link>
        </div>

        <p className="text-center text-gray-600 dark:text-gray-400 text-sm !mt-8">
          Don’t have an account?{" "}
          <Link href="/auth/signup" className="text-primary font-medium">
            Sign Up
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default SignInPage;
