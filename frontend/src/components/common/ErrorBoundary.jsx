import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('React ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center p-6 bg-[#F3FAFA]">
          <div className="max-w-md w-full p-8 bg-white rounded-2xl border border-[#A7E7DD] shadow-lg text-center space-y-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-teal-50 text-[#0FA58C] font-bold text-xl">
              !
            </div>
            <h2 className="text-xl font-serif font-bold text-[#0B2D58]">Something went wrong</h2>
            <p className="text-sm text-[#667085]">
              We encountered an issue rendering this section. Please reload the page or return to the homepage.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button 
                onClick={this.handleReload}
                className="btn-teal text-xs py-2.5 px-5"
              >
                Reload Page
              </button>
              <a 
                href="/"
                className="btn-outline-navy text-xs py-2.5 px-5"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
