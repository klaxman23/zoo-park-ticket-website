import React, { useState, useEffect } from 'react';
import Ticket from '../components/Ticket';
import ticketsData from '../../data/tickets.json';

const BookingPage = () => {
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        setTickets(ticketsData);
    }, []);

    const handleBooking = (ticketId) => {
        // Logic for booking a ticket
        alert(`Ticket ${ticketId} booked successfully!`);
    };

    return (
        <div>
            <h1>Book Your Tickets</h1>
            <div className="ticket-list">
                {tickets.map(ticket => (
                    <Ticket 
                        key={ticket.id} 
                        ticket={ticket} 
                        onBook={handleBooking} 
                    />
                ))}
            </div>
        </div>
    );
};

export default BookingPage;