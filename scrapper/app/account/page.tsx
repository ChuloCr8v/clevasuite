"use client";

import { Button, Form, Input, Card } from "antd";
import { CreditCard, User, Key } from "lucide-react";
import CardWrapper from "../components/global/CardWrapper";

const AccountPage = () => {
  return (
    <section className="pt-20 pb-32 w-screen bg-gradient-to-b from-primary/5 to-transparent">
      <div className="max-w-4xl mx-auto px-4 flex flex-col gap-8">
        <CardWrapper className="p-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <User /> Profile
          </h2>
          <Form layout="vertical">
            <Form.Item label="Name">
              <Input size="large" placeholder="Your name" />
            </Form.Item>
            <Form.Item label="Email">
              <Input size="large" placeholder="you@example.com" />
            </Form.Item>
            <Button type="primary">Save Changes</Button>
          </Form>
        </CardWrapper>

        <CardWrapper className="p-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <CreditCard /> Subscription
          </h2>
          <p className="text-gray-500 mb-4">
            Current Plan:{" "}
            <span className="font-semibold text-primary">Starter</span>
          </p>
          <Button type="default" className="mr-4">
            Upgrade Plan
          </Button>
          <Button danger>Cancel Subscription</Button>
        </CardWrapper>

        <CardWrapper className="p-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Key /> API Access
          </h2>
          <p className="text-gray-500">
            Your API Key:{" "}
            <code className="bg-gray-100 px-2 py-1 rounded">
              sk_live_************
            </code>
          </p>
          <Button className="mt-3">Regenerate Key</Button>
        </CardWrapper>
      </div>
    </section>
  );
};

export default AccountPage;
