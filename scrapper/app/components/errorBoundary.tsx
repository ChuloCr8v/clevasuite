"use client";
import React from "react";
import toast from "react-hot-toast";

type Props = {
  children: React.ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Global error caught:", error, info);
    toast.error(`Something went wrong: ${error.message}`);
  }

  render() {
    if (this.state.hasError) {
      // Optionally show fallback UI (or just let the toast appear)
      return (
        <div className="p-6 text-center">
          <h2 className="text-red-600 font-semibold text-lg mb-2">
            Oops, something went wrong.
          </h2>
          <p className="text-gray-600 mb-4">
            We’ve notified the team. Try reloading the page.
          </p>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => location.reload()}
          >
            Reload
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
