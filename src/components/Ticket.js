import React from 'react';

const Ticket = ({ ticket }) => {
    return (
        <div className="ticket">
            <h3>{ticket.name}</h3>
            <p>Price: ${ticket.price}</p>
            <p>{ticket.description}</p>
            <button>Add to Cart</button>
        </div>
    );
};

export default Ticket;