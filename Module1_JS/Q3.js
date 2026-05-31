const events = [
    {
        name: "Music",
        seats: 10
    },
    {
        name: "Sports",
        seats: 0
    }
];
events.forEach(event => {
    if(event.seats > 0) {
        console.log(event.name);
    }
});

try {
    throw "Invalid Event";
}
catch(error) {
    console.log(error);
}