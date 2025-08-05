import React from 'react';
import './App.css';

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <h1>Online Event Shop</h1>
                <p>
                    Welcome to your comprehensive online shop for products and events!
                </p>
                <div className="features">
                    <div className="feature">
                        <h3>🛍️ Products</h3>
                        <p>Clothes, Bags, Bottles, Perfumes</p>
                    </div>
                    <div className="feature">
                        <h3>🎉 Events</h3>
                        <p>Parties, Get-togethers, Proposals</p>
                    </div>
                    <div className="feature">
                        <h3>✨ Custom Events</h3>
                        <p>Personalized event planning</p>
                    </div>
                </div>
            </header>
        </div>
    );
}

export default App;