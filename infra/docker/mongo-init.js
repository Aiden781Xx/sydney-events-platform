db = db.getSiblingDB('sydney-events');
db.createCollection('events');
db.createCollection('users');
db.createCollection('ticketrequests');
db.createCollection('scrapinglogs');
