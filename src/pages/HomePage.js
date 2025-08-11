import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Ticket from '../components/Ticket';
import ticketsData from '../../data/tickets.json';

const HomePage = () => {
    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to the Zoo Park!</h1>
                <p>Explore our amazing collection of animals and enjoy a day of fun!</p>
                <h2>Ticket Options</h2>
                <div className="ticket-list">
                    {ticketsData.map(ticket => (
                        <Ticket key={ticket.id} ticket={ticket} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;