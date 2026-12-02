import React, { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected error',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="flex min-h-screen flex-col items-center justify-center bg-[#0F0F0F] px-4 text-center text-white"
        >
          <div className="max-w-md rounded-2xl border border-white/15 bg-[#1A1A1A] p-8 shadow-2xl">
            <h1 className="text-xl font-extrabold text-[#FFD15C]">
              حدث خطأ غير متوقع
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#E0E0E0]">
              يرجى إعادة تحميل الصفحة أو العودة إلى الصفحة الرئيسية لمطعم فرمجلي.
            </p>
            {this.state.errorMessage && (
              <p dir="ltr" className="mt-3 break-all rounded-lg bg-[#0F0F0F] p-2.5 text-xs text-red-300">
                {this.state.errorMessage.slice(0, 200)}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                window.location.hash = '';
                window.location.reload();
              }}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#F5B014] px-6 py-2.5 text-sm font-extrabold text-[#0F0F0F] hover:bg-[#FFD15C]"
            >
              إعادة تحميل الموقع
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
