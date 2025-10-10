"use client";

import CardWrapper from "@/app/components/global/CardWrapper";
import { Button, Form, Input } from "antd";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import AuthLayout from "../layout/layout";

const SignUpPage = () => {
  const onFinish = (values: any) => {
    console.log("Sign up data:", values);
    // handle signup logic here (API call or redirect)
  };

  return (
    <AuthLayout>
      <div className="w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-semibold mb-2">Create Your Account</h2>
          <p className="text-gray-500">
            Start scraping Amazon data in minutes.
          </p>
        </div>

        <Form
          layout="vertical"
          onFinish={onFinish}
          className="space-y-4 w-full"
        >
          <Form.Item
            label="Full Name"
            name="name"
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input size="large" placeholder="John Doe" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input size="large" placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter a password" }]}
          >
            <Input.Password size="large" placeholder="********" />
          </Form.Item>

          <Form.Item
            label="Repeat Password"
            name="repeatPassword"
            rules={[{ required: true, message: "Please enter a password" }]}
          >
            <Input.Password size="large" placeholder="********" />
          </Form.Item>

          <Button
            htmlType="submit"
            type="primary"
            size="large"
            block
            className="!mt-6"
          >
            Sign Up
          </Button>
        </Form>

        <div className="space-y-3 text-sm text-center text-gray-600 dark:text-gray-400">
          <p>
            Already have an account?{" "}
            <Link href="/auth/signin" className="text-primary font-medium">
              Sign In
            </Link>
          </p>

          <p>
            By signing up, you agree to our{" "}
            <Link href="/terms" className="underline">
              Terms
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SignUpPage;
