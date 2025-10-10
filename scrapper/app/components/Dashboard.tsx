"use client";

import { Button, Table, Progress, Card } from "antd";
import { RefreshCcw, Download } from "lucide-react";
import React from "react";
import CardWrapper from "./global/CardWrapper";

const DashboardPage = () => {
  const usage = 2500; // example
  const limit = 5000;

  const columns = [
    { title: "ASIN", dataIndex: "asin", key: "asin" },
    { title: "Title", dataIndex: "title", key: "title" },
    { title: "Date", dataIndex: "date", key: "date" },
  ];

  const data = [
    { asin: "B001", title: "Wireless Mouse", date: "2025-10-10" },
    { asin: "B002", title: "Mechanical Keyboard", date: "2025-10-09" },
  ];

  return (
    <section className="pt-16 pb-24 bg-gradient-to-b from-primary/5 to-transparent min-h-screen">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button type="default" icon={<RefreshCcw />}>
            Refresh Data
          </Button>
        </div>

        <CardWrapper className="p-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Monthly Usage</h3>
            <p className="text-gray-500">
              {usage} / {limit} products scraped
            </p>
          </div>
          <Progress percent={(usage / limit) * 100} showInfo />
        </CardWrapper>

        <CardWrapper className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Recent Scrapes</h3>
            <Button icon={<Download />}>Export CSV</Button>
          </div>
          <Table dataSource={data} columns={columns} pagination={false} />
        </CardWrapper>
      </div>
    </section>
  );
};

export default DashboardPage;
