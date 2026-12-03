import { Component } from 'react';

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, errorMessage: '' };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, errorMessage: error.message };
    }

    render() {
        if (this.state.hasError) {
        return (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>Something went wrong with the page.</h2>
                <p>{this.state.errorMessage}</p>
                <button onClick={() => window.location.reload()}>
                    Reload page
                </button>
            </div>
        );
        }

        return this.props.children;
    }
}