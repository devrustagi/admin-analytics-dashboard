import { Component } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Dashboard Error:", error);
    console.error("Error Details:", errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-transparent px-4 text-white">
          <div className="dashboard-surface w-full max-w-md p-7 text-center sm:p-8">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-300 ring-1 ring-inset ring-rose-400/10">
              <AlertTriangle size={32} />
            </div>

            <h1 className="text-2xl font-semibold tracking-tight">
              Something went wrong
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              An unexpected error occurred while loading the dashboard.
              Please try reloading the page.
            </p>

            <button
              type="button"
              onClick={this.handleReload}
              className="dashboard-primary-button mt-6"
            >
              <RefreshCw size={17} />
              Reload Dashboard
            </button>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
