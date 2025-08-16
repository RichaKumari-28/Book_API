const EventEmitter = require('events');
const bookEvents = new EventEmitter();

bookEvents.on('bookAdded', () => console.log('Book Added'));
bookEvents.on('bookUpdated', () => console.log('Book Updated'));
bookEvents.on('bookDeleted', () => console.log('Book Deleted'));

module.exports = bookEvents;