import e from 'express';
import mongoose from 'mongoose';
import validator from 'validator';

const reservationSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'Please enter your first name'],
        minLength: 3,
        maxLength: 30
    },
    lastName: {
        type: String,
        required: [true, 'Please enter your last name'],
        minLength: 3,
        maxLength: 30
    },

    email: {
        type: String,
        required: [true, 'Please enter your email'],
        validate: [validator.isEmail, 'Please enter a valid email address']
    },
    phone: {
        type: String,
        required: [true, 'Please enter your phone number'],
        validate: [
            {
                validator: function (v) {
                    return /^\d{10}$/.test(v);
                },
                message: 'Please enter a valid 10-digit phone number'
            }
        ]
    },
    date: {
        type: Date,
        required: [true, 'Please select a date']
    },
    time: {
        type: String,
        required: [true, 'Please select a time']
    }

});

export const Reservation = mongoose.model('Reservation', reservationSchema);
