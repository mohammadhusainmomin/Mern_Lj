import { Routes, Route } from 'react-router-dom';
import './App.css';
import './index.css';

import WaterTank from './component/WaterTank';
import Counter from './component/Counter';
import List from './component/List';
import TrafficSignal from './component/TrafficSignal';
import Form from './component/Form';
import Navbar from './component/Nav';
import Sidenav from './component/Sidenav';
import Footer from './component/Footer';
import Performancopt from './component/Performancopt';

function App() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <Sidenav />

            <main className="flex-1 p-6 md:ml-64">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <h2 className="mb-4 text-2xl font-bold">
                                Welcome to Mern
                            </h2>
                        }
                    />

                    <Route path="/watertank" element={<WaterTank />} />
                    <Route path="/counter" element={<Counter />} />
                    <Route path="/TrafficSignal" element={<TrafficSignal />} />
                    <Route path="/Form" element={<Form />} />
                    <Route path="/List" element={<List />} />
                    <Route path="/Performancopt" element={<Performancopt />} />
                </Routes>
            </main>

            <Footer />
        </div>
    );
}

export default App;
